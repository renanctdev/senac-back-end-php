# Desenvolvimento Web: Back-End · Senac Uberlândia

Projetos e exercícios do curso **Desenvolvimento Web: Back-End** do Senac Uberlândia (setembro a outubro de 2026), feitos em **PHP**.

O destaque é o **Pixel Store**. É a mesma loja que eu fiz no curso de [Front-End de Alta Performance](https://github.com/renanctdev/senac-front-end-alta-performance), só com HTML, CSS e JavaScript, e que aqui ganhou back-end: cadastro e login de usuários, catálogo carregado do servidor e cadastro de produtos com upload de imagem.

**Tecnologias:** PHP 8 · HTML5 · CSS3 · JavaScript

## Pixel Store

![Pixel Store: página inicial](docs/prints/ps-index.jpg)

### O que o back-end faz

- **Cadastro de usuário** (`cadastro.php`): grava o novo usuário em `usuarios.txt`.
- **Login** (`login.php`): confere usuário e senha lendo `usuarios.txt` e, se estiverem certos, redireciona para a área de cadastro de produtos.
- **Cadastro de produto** (`produto.php` e `admin.php`): recebe nome, preço, descrição e imagem, salva a imagem em `imagens/` e grava o produto em `produtos.txt`.
- **Catálogo** (`catalogo.php`): lê `produtos.txt` e monta os cards de produto.

Os dados ficam em arquivos `.txt`, separados por `|`. Foi assim que o curso apresentou persistência em PHP, antes de chegar em banco de dados.

| Catálogo | Login | Painel de cadastro de produto |
|---|---|---|
| ![Catálogo](docs/prints/ps-catalogo.jpg) | ![Login](docs/prints/ps-login.jpg) | ![Admin](docs/prints/ps-admin.jpg) |

### Próximos passos

O que eu mudaria hoje, com o que aprendi depois do curso:

- trocar os arquivos `.txt` por um banco de dados (MySQL ou PostgreSQL);
- guardar as senhas com `password_hash()` e conferir com `password_verify()`, em vez de texto puro;
- usar sessão (`session_start()`) para proteger as páginas de cadastro de produto;
- validar e limitar o tipo e o tamanho das imagens enviadas.

## Exercícios

| Arquivo | Aula | Conteúdo |
|---|---|---|
| [`exercicios/aula-01.php`](exercicios/aula-01.php) | 02/09/2026 | Primeiros exercícios: formulários com `POST`, funções, `for` e `while`, calculadora |
| [`exercicios/aula-02.php`](exercicios/aula-02.php) | aula 02 | Cadastro de produto com upload de imagem gravado em arquivo |

## Como rodar

Precisa do PHP instalado (8 ou mais novo).

```bash
git clone https://github.com/renanctdev/senac-back-end-php.git
cd senac-back-end-php/pixel-store
php -S localhost:8000
```

Depois abra `http://localhost:8000` no navegador. Para os exercícios, rode o mesmo comando dentro da pasta `exercicios` e abra `http://localhost:8000/aula-01.php`.

> Os usuários em `usuarios.txt` são dados de teste do curso.

## Sobre o curso

**Desenvolvimento Web: Back-End**, Senac Minas, unidade Uberlândia, de 01/09 a 27/10/2026. Antes dele fiz [Programador Web](https://github.com/renanctdev/senac-programador-web) e [Front-End de Alta Performance](https://github.com/renanctdev/senac-front-end-alta-performance).
