export default function handler(req, res) {
  res.setHeader("Content-Type", "text/html");
  res.send(`
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
    <meta charset="UTF-8">
    <title>Tabela de Margens</title>
    <style>
      .table-dev{
        border-collapse: collapse;
        width: 100%;
      }
      .table-dev th,
      .table-dev td {
        border: 1px solid black;
        text-align: center;
        padding: 8px;
      }
      .table-dev th {
        background-color: #f2f2f2;
      }
      #resultado {
        margin-top: 15px;
        font-size: 18px;
        font-weight: bold;
      }
    </style>
    </head>
    <body>
      <table class="table-dev">
        <thead>
          <tr>
            <th>Seleção</th>
            <th>Opção</th>
            <th>Filial</th>
            <th>Margem (R$)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td></td><td>1ª opção</td><td>Betunel</td><td>1540,00</td></tr>
          <tr><td></td><td>2ª opção</td><td>Nova Iguaçu</td><td>389,00</td></tr>
          <tr><td></td><td>3ª opção</td><td>Rio Claro</td><td>725,50</td></tr>
          <tr><td></td><td>4ª opção</td><td>Campos do Sol</td><td>980,75</td></tr>
          <tr><td></td><td>5ª opção</td><td>Porto Verde</td><td>1320,90</td></tr>
        </tbody>
      </table>
      <div id="resultado">Resultado Selecionado: R$ 0,00</div>
    </body>
    </html>
  `);
}
