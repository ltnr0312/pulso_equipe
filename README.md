# Pulso da Equipe

Avaliação de equipe em português, inspirada no relatório de amostra da The Table Group. O questionário tem 37 afirmações e cinco blocos de cultura. A visão geral inicial usa dados fictícios para demonstrar o relatório.

## Abrir no Windows

1. Extraia a pasta do ZIP. É preciso ter o [Node.js 20 ou superior](https://nodejs.org/en/download).
2. Abra **Iniciar.cmd** para usar neste computador ou **Iniciar na rede.cmd** para receber respostas de outros dispositivos na mesma rede privada. Se necessário, abra `http://localhost:4317` no navegador.
3. Escolha **Nova avaliação**, preencha o nome e o número de participantes. A organização é opcional.
4. Em **Convites e acesso**, copie um convite diferente para cada pessoa. Guarde também seu link de gestão, que dá acesso à coleta e ao relatório.
5. Acompanhe pela opção **Atualizar participação**. A coleta encerra automaticamente quando todos respondem. É possível encerrá-la após 75% de participação, com pelo menos duas respostas.
6. Abra **Relatório → Salvar em PDF**. Na caixa de impressão do navegador, selecione **Salvar como PDF**.

Mantenha o aplicativo rodando durante a coleta. No modo rede, o painel usa o endereço do computador que hospeda o servidor nos links dos convites. Se o computador tiver vários adaptadores de rede, selecione o endereço alcançável pela equipe. O Windows pode pedir para liberar a porta TCP 4317 para a rede privada. Se o endereço de rede mudar, copie os endereços atualizados a partir do painel. O atalho local continua abrindo a mesma avaliação.

## Equipes em redes diferentes

O aplicativo roda em servidor próprio, com o Node.js e armazenamento persistente. Para receber respostas de redes diferentes, execute `node server.mjs --rede` em uma máquina ou ambiente alcançável pela equipe, atrás de um proxy HTTPS, e acesse o painel usando o endereço HTTPS. O próprio painel usa o endereço acessado para montar os convites. Na rede local o servidor usa HTTP, adequado para a demonstração e para redes privadas confiáveis. O aplicativo não está publicado nem envia mensagens automaticamente.

## Dados e acesso

- O convite é individual e de uso único. O participante não precisa informar nome nem e-mail.
- O servidor guarda as contagens por opção e registra que um convite foi usado. O armazenamento não contém formulários individuais. O navegador guarda o rascunho temporário no dispositivo do participante até o envio.
- As avaliações ficam em `dados/avaliacoes.json`. Guarde uma cópia junto dos links privados de gestão. Esse arquivo contém chaves de acesso. Execute só uma instância do servidor por pasta de dados.
- Use `PULSO_PORT` para mudar a porta. `PULSO_DATA_DIR` aponta para outra pasta de armazenamento.

## Referência

A metodologia dentro da aplicação explica as médias, as faixas e o critério de divergência. O questionário em português e os exercícios são próprios do Pulso. [Pontuação da avaliação de referência](https://help.tablegroup.com/en/articles/1856321)
