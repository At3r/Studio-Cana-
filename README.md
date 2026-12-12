# Studio Canaã — site inicial frontend

Site demonstrativo de academia feito com HTML5, CSS3 e JavaScript puro. Cada função tem uma página HTML própria.

## Como executar no VS Code
1. Extraia `studio-canaa.zip`.
2. Abra a pasta `studio_canaa` no VS Code.
3. Instale a extensão **Live Server** (opcional, mas recomendada).
4. Clique com o botão direito em `index.html` e selecione **Open with Live Server**. Também é possível abrir `index.html` diretamente no navegador.

## Páginas
- `index.html` — início
- `nutricao.html` — registro de alimentos e estimativa de calorias
- `imc.html` — calculadora de IMC
- `loja.html` — produtos e carrinho local
- `login.html` — demonstração de login/cadastro local
- `sugestoes.html` — envio de sugestões anônimas locais
- `chat.html` — chat demonstrativo neste navegador
- `novidades.html` — novidades e desafios
- `treinos.html` — fichas de treino demonstrativas
- `agendamento.html` — agendamento local demonstrativo
- `admin.html` — painel administrativo demonstrativo

## Importante
Esta versão é apenas frontend. Os dados ficam no `localStorage` do navegador e não são compartilhados entre dispositivos ou usuários. Login não é seguro e não deve ser usado com senhas reais. O chat não é público/online. Para produção, será necessário backend, autenticação segura, banco de dados, regras de acesso, moderação e política de privacidade.

A estimativa calórica é aproximada e não substitui orientação de nutricionista. A calculadora de IMC é uma referência geral, não uma avaliação clínica; para menores de 20 anos, a interpretação é diferente e depende de idade e sexo.
