# Desenvolvimento Web: Back-End (Senac Uberlândia)

Projetos e exercícios do curso Desenvolvimento Web: Back-End do Senac Uberlândia, de setembro a outubro de 2026. Tudo em PHP.

O principal é o Pixel Store. Eu já tinha feito essa loja no curso de [Front-End](https://github.com/renanctdev/senac-front-end-alta-performance), só com HTML, CSS e JavaScript. Aqui ela ganhou back-end: cadastro e login de usuário, catálogo vindo do servidor e cadastro de produto com foto.

Feito com PHP 8, HTML, CSS e JavaScript.

## Pixel Store

![Pixel Store: página inicial](docs/prints/ps-index.jpg)

O que cada parte faz:

- `cadastro.php` salva o usuário novo em `usuarios.txt`;
- `login.php` confere usuário e senha nesse arquivo e, se estiver certo, manda pra tela de cadastrar produto;
- `produto.php` e `admin.php` recebem nome, preço, descrição e foto do produto, guardam a foto em `imagens/` e o produto em `produtos.txt`;
- `catalogo.php` lê `produtos.txt` e monta os cards da loja.
- `atendimento.php` salva as mensagens do formulário de contato em `mensagens.txt`.

Os dados ficam em arquivo `.txt`, separados por `|`, porque foi assim que o curso ensinou a guardar dados em PHP antes de chegar em banco de dados.

| Catálogo | Login | Cadastro de produto |
|---|---|---|
| ![Catálogo](docs/prints/ps-catalogo.jpg) | ![Login](docs/prints/ps-login.jpg) | ![Cadastro de produto](docs/prints/ps-admin.jpg) |

### O que eu ainda quero melhorar

- trocar os `.txt` por um banco de dados (MySQL ou PostgreSQL);
- salvar a senha com `password_hash()` e conferir com `password_verify()`, porque hoje ela fica em texto puro;
- usar sessão (`session_start()`) pra só quem fez login conseguir cadastrar produto;
- limitar o tipo e o tamanho das fotos que podem ser enviadas.

## Projeto final em grupo: sistema de clínica

O trabalho final do curso foi um sistema web de clínica em PHP e MySQL, feito por um grupo de seis pessoas no repositório [projetofinalbe-collab/TarefaFinal_SistemaWebClinica](https://github.com/projetofinalbe-collab/TarefaFinal_SistemaWebClinica). Tem cadastro de pacientes, médicos, convênios e consultas, área de exames e área do paciente.

A minha parte foi a busca de consultas na área do paciente (`areaDoCliente.php`) e o dump do banco de dados.

## Exercícios

| Arquivo | Aula | O que tem |
|---|---|---|
| [`exercicios/aula-01.php`](exercicios/aula-01.php) | 02/09/2026 | Primeiros exercícios: formulário com `POST`, funções, `for`, `while` e uma calculadora |
| [`exercicios/aula-02.php`](exercicios/aula-02.php) | aula 2 | Cadastro de produto com foto, salvo em arquivo |

## Como rodar

Precisa ter o PHP instalado (versão 8 pra cima).

```bash
git clone https://github.com/renanctdev/senac-back-end-php.git
cd senac-back-end-php/pixel-store
php -S localhost:8000
```

Aí é só abrir `http://localhost:8000` no navegador. Pros exercícios, roda o mesmo comando dentro da pasta `exercicios` e abre `http://localhost:8000/aula-01.php`.

Os usuários que estão em `usuarios.txt` são só de teste.

## Sobre o curso

Desenvolvimento Web: Back-End, Senac Minas, unidade Uberlândia, de 01/09 a 27/10/2026. Antes dele eu fiz o [Programador Web](https://github.com/renanctdev/senac-programador-web) e o [Front-End de Alta Performance](https://github.com/renanctdev/senac-front-end-alta-performance).
