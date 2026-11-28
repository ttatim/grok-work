# Passo 4 — Pastas de instaladores

Estrutura criada:

```
release/
├── macos/     # DMG universal (Intel + Apple Silicon)
├── windows/   # Instalador NSIS
└── ipad/      # Notas para iPad (não Electron)
```

## Limitações documentadas

- Windows 7: não suportado de forma confiável
- macOS: versão mínima determinada pelo Electron
- iPad: requer stack diferente de Electron
