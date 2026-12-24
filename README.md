# Olá, sou Pedro Melo 👋

> Blue Team · SOC · SIEM · EDR · Resposta a incidentes · Automação · IA

Comecei em TI no suporte e hoje trabalho com segurança da informação. No SOC, investigo alertas, analiso logs e automatizo tarefas de triagem. Gosto de documentar as decisões que tomei durante uma investigação e mostrar como testar as automações que desenvolvi.

---

## 🛠 Stack principal

| Categoria | Tecnologias |
|---|---|
| Linguagens | Python · JavaScript · Shell · SQL · HTML/CSS |
| Segurança | Wazuh · CrowdStrike Falcon · Análise de CVEs · Resposta a incidentes |
| Sistemas e redes | Windows · Linux · Active Directory · TCP/IP · FortiGate · VPN |
| Automação | n8n · APIs REST · Webhooks · Git · Docker |
| IA e dados | LangChain · RAG · Groq · Ollama · Qdrant · Redis · OpenSearch |

---

## 📂 Projetos

### 🤖 [Assistente de SOC com IA e RAG](https://github.com/pedro-lucas-melo/pedro-lucas-melo/tree/main/projetos/soc-assistant)

Desenvolvi um chat para consultar alertas do Wazuh em português. A base vetorial ajuda a escolher os filtros e o Indexer fornece os números. Documentei a arquitetura, os testes de isolamento entre usuários e reconstruí cinco consultas com dados fictícios.

`n8n` `LangChain` `Groq` `Qdrant` `Ollama` `Redis`

### 🚨 [Triagem e notificação de alertas do Wazuh](https://github.com/pedro-lucas-melo/pedro-lucas-melo/tree/main/projetos/wazuh-n8n-alerts)

Criei seis fluxos para filtrar alertas, agrupar repetições e enviar e-mails com contexto para investigação. Um sétimo fluxo avisa quando uma automação falha. Cada cenário inclui uma entrada de teste e uma prévia do e-mail.

`Wazuh` `n8n` `JavaScript` `Webhooks` `SMTP`

### 🔎 [Resposta a incidente de cryptojacking em um servidor Wazuh](https://github.com/pedro-lucas-melo/pedro-lucas-melo/tree/main/projetos/wazuh-cryptomining-ir)

Um pico de CPU levou à descoberta de um minerador de Monero e de uma interrupção parcial na coleta de logs. Neste estudo de caso anonimizado, explico como reconstruí a sequência dos eventos e por que a ordem das ações de contenção fez diferença.

`Incident Response` `Linux` `Wazuh` `Análise de logs`

### 🛡️ [Correlação de falhas de login no FortiGate](https://github.com/pedro-lucas-melo/pedro-lucas-melo/tree/main/projetos/fortigate-login-correlation)

Agrupei tentativas por IP para investigar possíveis casos de força bruta. O fluxo reduz avisos repetidos e volta a alertar quando muda a conta ou a origem do acesso, como SSL-VPN ou administração.

`FortiGate` `n8n` `Data Tables` `AbuseIPDB` `Microsoft Graph`

### 📋 [Relatório semanal de vulnerabilidades](https://github.com/pedro-lucas-melo/pedro-lucas-melo/tree/main/projetos/wazuh-cve-report)

Automatizei a montagem e o envio de um resumo de CVEs por e-mail. A mensagem destaca pacotes prioritários, agentes afetados e mudanças desde o relatório anterior. Os CSVs recebidos pelo fluxo seguem em anexo.

`Wazuh` `n8n` `JavaScript` `CSV` `SMTP`

### 📡 [Wazuh → WhatsApp](https://github.com/pedro-lucas-melo/wazuh-whatsapp-alert)

Integração em Python que envia alertas pelo WhatsApp via Twilio ou Evolution API. A mensagem reúne severidade, agente, IP e horário da ocorrência.

`Python` `Wazuh` `Twilio` `Evolution API`

### 🔐 [CopyFail · CVE-2026-31431](https://github.com/pedro-lucas-melo/Estudo-de-Caso-CVE-2026-31431-CopyFail)

Estudo de caso sobre escalada de privilégios no kernel Linux, com verificações do ambiente, medidas de hardening e um roteiro de resposta a incidentes.

`Shell` `Python` `Linux` `CVE`

### 🎯 [Moniker Link · CVE-2024-21413](https://github.com/pedro-lucas-melo/Estudo-de-Caso-CVE-2024-21413)

Análise de uma vulnerabilidade no Microsoft Outlook, com diagrama interativo do cenário e documentação de medidas de mitigação.

`Windows` `Outlook` `HTML` `CVE`

<details>
<summary><strong>Outros projetos de automação, desenvolvimento e estudos</strong></summary>

### 📨 [Newsletter Digest Bot](https://github.com/pedro-lucas-melo/Newsletter-Digest-Bot-Automa-o-com-n8n)

Sincronizei a chegada de três newsletters no Gmail com Data Tables do n8n. Quando todas as edições previstas para o dia chegam, o Gemini gera um resumo para o Telegram.

`n8n` `Gemini API` `Telegram Bot` `Gmail API`

### 🎬 [Project-Streaming](https://github.com/pedro-lucas-melo/Project-Streaming)

Servidor de streaming local para assistir a filmes e séries pelo navegador da TV. O player tem controles próprios e usa requisições HTTP Range para avançar e voltar no vídeo.

`Python` `aiohttp` `Jinja2` `JavaScript`

### 📚 ipam-concurso

Material interativo para estudar para o concurso de Técnico em Informática do IPAM, com flashcards e simulado cronometrado.

`HTML` `CSS` `JavaScript`

</details>

---

## 📊 Plataformas

[![TryHackMe](https://img.shields.io/badge/TryHackMe-MrRobotnik-red?style=flat-square&logo=tryhackme)](https://tryhackme.com/p/MrRobotnik)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-pedro--melo-blue?style=flat-square&logo=linkedin)](https://linkedin.com/in/pedro-melo-942b66282)

---

## 📈 Atividade recente

<!--START_SECTION:activity-->
- Publiquei [cinco projetos de segurança defensiva](https://github.com/pedro-lucas-melo/pedro-lucas-melo/tree/main/projetos) com exemplos de laboratório e um estudo de caso anonimizado.
- Adicionei [testes de consultas ao SIEM](https://github.com/pedro-lucas-melo/pedro-lucas-melo/blob/main/projetos/soc-assistant/validar.mjs) para conferir períodos, totais, rankings e listagens.
<!--END_SECTION:activity-->

*Hacking, coding, documenting. Repeat. 🔐*

---
