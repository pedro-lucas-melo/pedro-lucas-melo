# Segurança defensiva e automação de SOC

Trabalho com monitoramento, investigação de incidentes e automação de rotinas de segurança. Reuni aqui projetos que mostram como consulto o SIEM, organizo alertas para triagem e uso evidências para tomar decisões durante um incidente.

## Projetos em destaque

### [Assistente de SOC com IA e RAG](https://github.com/pedro-lucas-melo/soc-assistant)

**Como responder “e ontem?” sem repetir a contagem de hoje?** O agente preserva os filtros da conversa, consulta o período correto e usa uma base vetorial para interpretar o vocabulário do ambiente. O projeto documenta a arquitetura do portal e inclui uma demonstração local das consultas.

`n8n` · `LangChain` · `Groq` · `Qdrant` · `Ollama` · `Redis` · `OpenSearch`

### [Triagem e notificação de alertas](https://github.com/pedro-lucas-melo/wazuh-n8n-alerts)

**Quando duas ocorrências merecem dois avisos?** Seis fluxos aplicam critérios de deduplicação por categoria. Outro fluxo monitora falhas das próprias automações. Há exemplos de entrada e prévias dos e-mails de cada cenário.

`Wazuh` · `n8n` · `JavaScript` · `Microsoft 365` · `Windows`

### [Resposta a um incidente de mineração indevida](https://github.com/pedro-lucas-melo/wazuh-cryptomining-ir)

**O que fazer quando o servidor de monitoramento também foi comprometido?** O estudo de caso reconstrói como um pico de CPU levou à identificação de um minerador, de um processo supervisor e de uma interrupção parcial da coleta de logs.

`Resposta a incidentes` · `Linux` · `Análise de logs` · `Wazuh`

## Outras automações

| Projeto | Decisão técnica demonstrada |
| --- | --- |
| [Correlação de falhas de login no FortiGate](https://github.com/pedro-lucas-melo/fortigate-login-correlation) | Agrupar tentativas por IP sem perder mudanças de conta ou de origem do acesso. |
| [Relatório semanal de vulnerabilidades](https://github.com/pedro-lucas-melo/wazuh-cve-report) | Apresentar prioridades por pacote e preservar o detalhe por agente nos CSVs recebidos. |

## Como explorar

Os links acima abrem os repositórios individuais. As pastas deste diretório preservam a primeira versão dos projetos. Nos quatro repositórios com código, execute `node validar.mjs` com Node.js 20 ou superior. Os testes usam dados fictícios e dispensam credenciais. As prévias HTML de e-mail podem ser abertas localmente.

O estudo de caso foi reescrito para preservar a confidencialidade. Os fluxos de laboratório estão inativos e sem vínculos com contas reais. As integrações descritas nos projetos originais ficam fora dos testes locais.
