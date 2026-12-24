# Correlação de falhas de login no FortiGate

**FortiGate · n8n · Data Tables · JavaScript · AbuseIPDB · Microsoft Graph**

Três falhas do mesmo IP atingem duas contas em poucos segundos. Quantas notificações ajudam o analista? O fluxo reúne as tentativas próximas em um único resumo e volta a avisar quando muda o usuário ou a origem do acesso, como administração ou SSL-VPN.

O resultado apoia a triagem de possível força bruta. A primeira falha elegível já pode gerar aviso. O fluxo não aplica um número mínimo de falhas nem bloqueia endereços automaticamente.

## Exemplo reproduzível

[Três requisições fictícias](exemplos/falhas.json) representam eventos que chegam ao mesmo firewall durante a espera. A [prévia do aviso](exemplos/fortigate.html) mostra o resumo gerado localmente.

| Entrada | Situação | Resultado esperado |
| --- | --- | --- |
| Conta A, conta A e conta B em SSL-VPN | Mesmo IP e mesma espera | Um resumo com três falhas e duas contas |
| Nova tentativa da conta A em SSL-VPN | Mesmo IP, dentro do intervalo de supressão | Sem novo aviso |
| Conta A na interface administrativa | Mesmo IP, outra origem | Novo aviso |
| Tentativa sem IP identificável | Entrada insuficiente para correlação | Evento descartado |

## Lógica

1. Um webhook autenticado recebe um evento por requisição. O nó de normalização trata campos ausentes e tenta recuperar o IP informado no serviço.
2. O fluxo procura tentativas pendentes do mesmo IP, grava a ocorrência e deixa a primeira execução aguardar as demais.
3. Após a espera, a consulta por IP recupera o histórico recente. O código separa a contagem da janela e o controle de repetição por usuário e origem.
4. Quando há novidade, o fluxo prepara a notificação e usa o Microsoft Graph para envio. A consulta de reputação é opcional. O modelo utiliza o código de país quando disponível.
5. Uma ramificação registra as tentativas processadas. O nó de limpeza de linhas com mais de 24 horas vem desativado.

## Teste local

Execute com Node.js 20 ou superior, sem instalar dependências.

```sh
node validar.mjs
node validar.mjs --html
```

O script simula registros e horários para exercitar a normalização, a janela de correlação e a supressão de repetições. Ele não acessa o firewall, o banco do n8n, o AbuseIPDB ou o Graph.

## Configuração do laboratório

- Importe [o fluxo](workflows/fortigate.json) e configure autenticação por cabeçalho no webhook. Em `Parametros`, ajuste os endereços de teste. Os valores da demonstração são 30 segundos de espera, 5 minutos de contagem e 10 minutos de supressão.
- Crie uma tabela exclusiva para o teste e selecione-a nos cinco nós de Data Table. Mantenha o intervalo de supressão igual ou superior ao de contagem, pois ele limita a consulta de histórico.
- Configure uma credencial OAuth2 de laboratório para o Graph e valide o remetente antes de testar o envio. Para experimentar a entrada, envie um objeto por vez do arquivo de exemplo.
- O nó de consulta externa e o de limpeza estão desativados. A consulta compartilharia o IP com um terceiro. O fluxo original identifica endereços internos na formatação, depois da consulta. Mantenha o nó desativado até aplicar uma política de saída antes dele. Use apenas dados fictícios.

| Coluna | Tipo na tabela | Finalidade |
| --- | --- | --- |
| `ip` | string | Origem da correlação |
| `usuario` | string | Conta tentada |
| `origem` | string | admin, sslvpn ou outro |
| `servico` | string | Serviço observado |
| `dispositivo` | string | Firewall de teste |
| `evento_em` | dateTime | Horário do recebimento |
| `alertado` | boolean | Registro já tratado pela lógica |

## Limitações observadas

A marcação acontece em uma ramificação independente do envio. Um registro marcado pode corresponder a uma repetição suprimida ou a uma entrega que falhou. Em uma evolução, eu separaria os estados de suprimido, pendente e enviado, com confirmação do Graph. A consulta e a gravação também são etapas separadas, então execuções simultâneas podem disputar a mesma janela.

A chave atual agrupa pelo IP. Em um cenário com vários firewalls, vale testar o efeito de incluir o dispositivo na chave para separar ambientes.
