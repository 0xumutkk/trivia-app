module quiz3::quiz3 {
    use aptos_framework::event;
    use aptos_framework::timestamp;
    use aptos_std::hash;
    use std::bcs;
    use std::signer;
    use std::vector;

    const E_ALREADY_INITIALIZED: u64 = 1;
    const E_NOT_INITIALIZED: u64 = 2;
    const E_NOT_MODULE_ADMIN: u64 = 3;
    const E_NOT_ADMIN: u64 = 4;
    const E_SEASON_NOT_FOUND: u64 = 5;
    const E_INVALID_STATUS_TRANSITION: u64 = 6;
    const E_DUPLICATE_ROUND_ID: u64 = 7;
    const E_DUPLICATE_BATCH_ID: u64 = 8;
    const E_EMPTY_MERKLE_ROOT: u64 = 9;
    const E_INVALID_PROOF: u64 = 10;
    const E_ALREADY_CLAIMED: u64 = 11;
    const E_SEASON_NOT_FINALIZED: u64 = 12;
    const E_INVALID_PROOF_LENGTH: u64 = 13;

    const STATUS_OPEN: u8 = 1;
    const STATUS_CLOSED: u8 = 2;
    const STATUS_FINALIZED: u8 = 3;

    #[event]
    struct SeasonOpenedEvent has drop, store {
        season_id: u64,
        opened_at: u64,
    }

    #[event]
    struct RoundCommittedEvent has drop, store {
        season_id: u64,
        round_id: u64,
        commitment_hash: vector<u8>,
        committed_at: u64,
    }

    #[event]
    struct SeasonClosedEvent has drop, store {
        season_id: u64,
        closed_at: u64,
    }

    #[event]
    struct ResultsBatchRecordedEvent has drop, store {
        season_id: u64,
        batch_id: u64,
        batch_hash: vector<u8>,
        result_count: u64,
        recorded_at: u64,
    }

    #[event]
    struct SeasonFinalizedEvent has drop, store {
        season_id: u64,
        merkle_root: vector<u8>,
        total_players: u64,
        finalized_at: u64,
    }

    #[event]
    struct VerifiedScoreClaimedEvent has drop, store {
        season_id: u64,
        player: address,
        score: u64,
        rank: u64,
        reward_points: u64,
        claimed_at: u64,
    }

    struct RoundCommitment has copy, drop, store {
        round_id: u64,
        commitment_hash: vector<u8>,
        committed_at: u64,
    }

    struct ResultsBatch has copy, drop, store {
        batch_id: u64,
        batch_hash: vector<u8>,
        result_count: u64,
        recorded_at: u64,
    }

    struct Season has drop, store {
        id: u64,
        status: u8,
        opened_at: u64,
        closed_at: u64,
        finalized_at: u64,
        total_players: u64,
        merkle_root: vector<u8>,
        rounds: vector<RoundCommitment>,
        result_batches: vector<ResultsBatch>,
    }

    struct ClaimRecord has copy, drop, store {
        season_id: u64,
        player: address,
    }

    struct ScoreLeaf has copy, drop, store {
        season_id: u64,
        player: address,
        score: u64,
        rank: u64,
        reward_points: u64,
        nonce: u64,
    }

    struct Config has key {
        admin: address,
        next_season_id: u64,
        seasons: vector<Season>,
        claims: vector<ClaimRecord>,
    }

    /// One-time setup for V2 contract state.
    /// Must be executed by the module address signer.
    public entry fun initialize(account: &signer) {
        let module_addr = @quiz3;
        let caller = signer::address_of(account);
        assert!(caller == module_addr, E_NOT_MODULE_ADMIN);
        assert!(!exists<Config>(module_addr), E_ALREADY_INITIALIZED);
        move_to(account, Config {
            admin: caller,
            next_season_id: 1,
            seasons: vector[],
            claims: vector[],
        });
    }

    /// Open a new season. Returns monotonically increasing season_id.
    public entry fun open_season(account: &signer) acquires Config {
        assert_initialized();
        let cfg = borrow_global_mut<Config>(@quiz3);
        assert_admin(account, cfg.admin);

        let season_id = cfg.next_season_id;
        cfg.next_season_id = season_id + 1;

        let now = timestamp::now_seconds();
        vector::push_back(&mut cfg.seasons, Season {
            id: season_id,
            status: STATUS_OPEN,
            opened_at: now,
            closed_at: 0,
            finalized_at: 0,
            total_players: 0,
            merkle_root: vector[],
            rounds: vector[],
            result_batches: vector[],
        });

        event::emit(SeasonOpenedEvent { season_id, opened_at: now });
    }

    /// Commit round-level hash for replayable/off-chain verification.
    public entry fun commit_round(
        account: &signer,
        season_id: u64,
        round_id: u64,
        commitment_hash: vector<u8>,
    ) acquires Config {
        assert_initialized();
        let cfg = borrow_global_mut<Config>(@quiz3);
        assert_admin(account, cfg.admin);

        let idx = season_index(&cfg.seasons, season_id);
        let season = vector::borrow_mut(&mut cfg.seasons, idx);
        assert!(season.status == STATUS_OPEN, E_INVALID_STATUS_TRANSITION);
        assert!(!contains_round_id(&season.rounds, round_id), E_DUPLICATE_ROUND_ID);

        let now = timestamp::now_seconds();
        vector::push_back(&mut season.rounds, RoundCommitment {
            round_id,
            commitment_hash: copy commitment_hash,
            committed_at: now,
        });

        event::emit(RoundCommittedEvent {
            season_id,
            round_id,
            commitment_hash,
            committed_at: now,
        });
    }

    /// Move season from OPEN to CLOSED. No more rounds can be committed.
    public entry fun close_season(account: &signer, season_id: u64) acquires Config {
        assert_initialized();
        let cfg = borrow_global_mut<Config>(@quiz3);
        assert_admin(account, cfg.admin);

        let idx = season_index(&cfg.seasons, season_id);
        let season = vector::borrow_mut(&mut cfg.seasons, idx);
        assert!(season.status == STATUS_OPEN, E_INVALID_STATUS_TRANSITION);

        let now = timestamp::now_seconds();
        season.status = STATUS_CLOSED;
        season.closed_at = now;

        event::emit(SeasonClosedEvent { season_id, closed_at: now });
    }

    /// Record batch hash for off-chain computed results.
    public entry fun record_results_batch(
        account: &signer,
        season_id: u64,
        batch_id: u64,
        batch_hash: vector<u8>,
        result_count: u64,
    ) acquires Config {
        assert_initialized();
        let cfg = borrow_global_mut<Config>(@quiz3);
        assert_admin(account, cfg.admin);

        let idx = season_index(&cfg.seasons, season_id);
        let season = vector::borrow_mut(&mut cfg.seasons, idx);
        assert!(season.status == STATUS_CLOSED, E_INVALID_STATUS_TRANSITION);
        assert!(
            !contains_batch_id(&season.result_batches, batch_id),
            E_DUPLICATE_BATCH_ID
        );

        let now = timestamp::now_seconds();
        vector::push_back(&mut season.result_batches, ResultsBatch {
            batch_id,
            batch_hash: copy batch_hash,
            result_count,
            recorded_at: now,
        });

        event::emit(ResultsBatchRecordedEvent {
            season_id,
            batch_id,
            batch_hash,
            result_count,
            recorded_at: now,
        });
    }

    /// Finalize season with the canonical Merkle root for score claims.
    public entry fun finalize_season(
        account: &signer,
        season_id: u64,
        merkle_root: vector<u8>,
        total_players: u64,
    ) acquires Config {
        assert_initialized();
        assert!(vector::length(&merkle_root) > 0, E_EMPTY_MERKLE_ROOT);

        let cfg = borrow_global_mut<Config>(@quiz3);
        assert_admin(account, cfg.admin);

        let idx = season_index(&cfg.seasons, season_id);
        let season = vector::borrow_mut(&mut cfg.seasons, idx);
        assert!(season.status == STATUS_CLOSED, E_INVALID_STATUS_TRANSITION);

        let now = timestamp::now_seconds();
        season.status = STATUS_FINALIZED;
        season.finalized_at = now;
        season.total_players = total_players;
        season.merkle_root = copy merkle_root;

        event::emit(SeasonFinalizedEvent {
            season_id,
            merkle_root,
            total_players,
            finalized_at: now,
        });
    }

    /// Player claim with Merkle proof against finalized season root.
    /// leaf = sha3_256(BCS(ScoreLeaf { season_id, player, score, rank, reward_points, nonce }))
    public entry fun claim_verified_score(
        player: &signer,
        season_id: u64,
        score: u64,
        rank: u64,
        reward_points: u64,
        nonce: u64,
        proof_hashes: vector<vector<u8>>,
        proof_is_left: vector<bool>,
    ) acquires Config {
        assert_initialized();
        assert!(
            vector::length(&proof_hashes) == vector::length(&proof_is_left),
            E_INVALID_PROOF_LENGTH
        );

        let player_addr = signer::address_of(player);
        let cfg = borrow_global_mut<Config>(@quiz3);
        assert!(!is_claimed(&cfg.claims, season_id, player_addr), E_ALREADY_CLAIMED);

        let idx = season_index(&cfg.seasons, season_id);
        let root = {
            let season = vector::borrow(&cfg.seasons, idx);
            assert!(season.status == STATUS_FINALIZED, E_SEASON_NOT_FINALIZED);
            clone_bytes(&season.merkle_root)
        };

        let leaf = ScoreLeaf {
            season_id,
            player: player_addr,
            score,
            rank,
            reward_points,
            nonce,
        };
        let leaf_hash = hash::sha3_256(bcs::to_bytes(&leaf));
        let ok = verify_merkle_proof(leaf_hash, proof_hashes, proof_is_left, root);
        assert!(ok, E_INVALID_PROOF);

        vector::push_back(&mut cfg.claims, ClaimRecord {
            season_id,
            player: player_addr,
        });
        event::emit(VerifiedScoreClaimedEvent {
            season_id,
            player: player_addr,
            score,
            rank,
            reward_points,
            claimed_at: timestamp::now_seconds(),
        });
    }

    #[view]
    public fun get_admin(): address acquires Config {
        assert_initialized();
        let cfg = borrow_global<Config>(@quiz3);
        cfg.admin
    }

    #[view]
    public fun get_next_season_id(): u64 acquires Config {
        assert_initialized();
        let cfg = borrow_global<Config>(@quiz3);
        cfg.next_season_id
    }

    #[view]
    public fun get_season_status(season_id: u64): u8 acquires Config {
        assert_initialized();
        let cfg = borrow_global<Config>(@quiz3);
        let idx = season_index(&cfg.seasons, season_id);
        let season = vector::borrow(&cfg.seasons, idx);
        season.status
    }

    #[view]
    public fun get_season_merkle_root(season_id: u64): vector<u8> acquires Config {
        assert_initialized();
        let cfg = borrow_global<Config>(@quiz3);
        let idx = season_index(&cfg.seasons, season_id);
        let season = vector::borrow(&cfg.seasons, idx);
        clone_bytes(&season.merkle_root)
    }

    #[view]
    public fun has_player_claimed(season_id: u64, player: address): bool acquires Config {
        assert_initialized();
        let cfg = borrow_global<Config>(@quiz3);
        is_claimed(&cfg.claims, season_id, player)
    }

    fun assert_initialized() {
        assert!(exists<Config>(@quiz3), E_NOT_INITIALIZED);
    }

    fun assert_admin(account: &signer, admin: address) {
        assert!(signer::address_of(account) == admin, E_NOT_ADMIN);
    }

    fun season_index(seasons: &vector<Season>, season_id: u64): u64 {
        let len = vector::length(seasons);
        let i = 0;
        while (i < len) {
            let season = vector::borrow(seasons, i);
            if (season.id == season_id) {
                return i
            };
            i = i + 1;
        };
        abort E_SEASON_NOT_FOUND
    }

    fun contains_round_id(rounds: &vector<RoundCommitment>, round_id: u64): bool {
        let len = vector::length(rounds);
        let i = 0;
        while (i < len) {
            let round = vector::borrow(rounds, i);
            if (round.round_id == round_id) {
                return true
            };
            i = i + 1;
        };
        false
    }

    fun contains_batch_id(batches: &vector<ResultsBatch>, batch_id: u64): bool {
        let len = vector::length(batches);
        let i = 0;
        while (i < len) {
            let batch = vector::borrow(batches, i);
            if (batch.batch_id == batch_id) {
                return true
            };
            i = i + 1;
        };
        false
    }

    fun is_claimed(claims: &vector<ClaimRecord>, season_id: u64, player: address): bool {
        let len = vector::length(claims);
        let i = 0;
        while (i < len) {
            let claim = vector::borrow(claims, i);
            if (claim.season_id == season_id && claim.player == player) {
                return true
            };
            i = i + 1;
        };
        false
    }

    fun verify_merkle_proof(
        leaf_hash: vector<u8>,
        proof_hashes: vector<vector<u8>>,
        proof_is_left: vector<bool>,
        root: vector<u8>,
    ): bool {
        let cursor = leaf_hash;
        let len = vector::length(&proof_hashes);
        if (len != vector::length(&proof_is_left)) {
            return false
        };

        let i = 0;
        while (i < len) {
            let sibling = clone_bytes(vector::borrow(&proof_hashes, i));
            let is_left = *vector::borrow(&proof_is_left, i);
            if (is_left) {
                cursor = hash_pair(sibling, cursor);
            } else {
                cursor = hash_pair(cursor, sibling);
            };
            i = i + 1;
        };
        cursor == root
    }

    fun hash_pair(left: vector<u8>, right: vector<u8>): vector<u8> {
        let bytes = left;
        vector::append(&mut bytes, right);
        hash::sha3_256(bytes)
    }

    fun clone_bytes(input: &vector<u8>): vector<u8> {
        let out = vector[];
        let len = vector::length(input);
        let i = 0;
        while (i < len) {
            vector::push_back(&mut out, *vector::borrow(input, i));
            i = i + 1;
        };
        out
    }
}
