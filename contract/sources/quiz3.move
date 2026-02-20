module quiz3::quiz3 {
    use aptos_framework::event;
    use aptos_framework::timestamp;

    /// Emitted when a player submits their quiz score
    #[event]
    struct QuizResultEvent has drop, store {
        player: address,
        score: u64,
        timestamp: u64,
    }

    /// Submit quiz score to the blockchain.
    /// The signer's address and score are recorded in an event.
    public entry fun submit_score(account: &signer, score: u64) {
        let player = std::signer::address_of(account);
        let now = timestamp::now_seconds();
        event::emit(QuizResultEvent {
            player,
            score,
            timestamp: now,
        });
    }
}
