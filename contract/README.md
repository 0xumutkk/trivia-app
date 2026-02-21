# Quiz3 Move Contract V2

Bu sürümde tekil `submit_score` modeli kaldırıldı. Yerine:

- sezon yönetimi (`open_season`, `close_season`)
- round hash commit (`commit_round`)
- batch sonuç kaydı (`record_results_batch`)
- sezon finalizasyonu (`finalize_season`)
- merkle proof ile doğrulanabilir skor claim (`claim_verified_score`)

akışı eklendi.

## Deploy

1. Aptos CLI kur: https://aptos.dev/tools/aptos-cli
2. `aptos init --network testnet`
3. Testnet faucet ile hesabı fonla: https://aptos.dev/en/network/faucet
4. Derle:

```bash
aptos move compile --named-addresses quiz3=<YOUR_ADDRESS>
```

5. Publish:

```bash
aptos move publish --named-addresses quiz3=<YOUR_ADDRESS> --assume-yes
```

6. Mobil uygulama için adres:

```bash
EXPO_PUBLIC_QUIZ_MODULE_ADDRESS=<YOUR_ADDRESS>
```

## Testnet Lifecycle (Sezon Aç/Kapat/Finalize)

`<ADDR>` yerine modül adresini koy.

### 0) İlk kurulum (bir kez)

```bash
aptos move run \
  --function-id <ADDR>::quiz3::initialize \
  --assume-yes
```

### 1) Sezon aç

```bash
aptos move run \
  --function-id <ADDR>::quiz3::open_season \
  --assume-yes
```

### 2) Round commitment ekle

`hex:0x...` değeri off-chain round içeriğinin hash/commitment çıktısı olmalı.

```bash
aptos move run \
  --function-id <ADDR>::quiz3::commit_round \
  --args u64:1 u64:1 hex:0x1111222233334444 \
  --assume-yes
```

### 3) Sezon kapat

```bash
aptos move run \
  --function-id <ADDR>::quiz3::close_season \
  --args u64:1 \
  --assume-yes
```

### 4) Batch sonuç kaydet

```bash
aptos move run \
  --function-id <ADDR>::quiz3::record_results_batch \
  --args u64:1 u64:1 hex:0xaabbccdd u64:500 \
  --assume-yes
```

### 5) Sezon finalize et (canonical merkle root)

```bash
aptos move run \
  --function-id <ADDR>::quiz3::finalize_season \
  --args u64:1 hex:0xfeedbeef u64:500 \
  --assume-yes
```

## View Fonksiyonları

```bash
aptos move view --function-id <ADDR>::quiz3::get_next_season_id
aptos move view --function-id <ADDR>::quiz3::get_season_status --args u64:1
aptos move view --function-id <ADDR>::quiz3::get_season_merkle_root --args u64:1
aptos move view --function-id <ADDR>::quiz3::has_player_claimed --args u64:1 address:<PLAYER_ADDR>
```

Durum kodları:

- `1`: OPEN
- `2`: CLOSED
- `3`: FINALIZED
