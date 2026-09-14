# Ampliar cards exportados

## Alteração
- Aumentar as dimensões do card PNG exportado.
- Ampliar a foto para ocupar quase toda a largura útil do card.
- Manter nome, descrição e preço abaixo da imagem, sem cortes ou sobreposições.
- Preservar a exportação em lote no arquivo ZIP e os nomes atuais dos arquivos.

## Validação
- Exportar um card real e conferir visualmente o enquadramento, a legibilidade e os limites do conteúdo.
- Confirmar que o ZIP continua sendo gerado normalmente.

## Detalhes técnicos
- Ajustar apenas o gerador de cards, sem alterar o catálogo online nem o PDF.
- Manter a imagem quadrada com `object-fit: cover`, aumentando proporcionalmente o card e a área da foto.
