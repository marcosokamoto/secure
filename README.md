# SECURE 1.0

Gerador de senhas aleatórias desenvolvido para funcionar diretamente no navegador.

## Sobre o projeto

O SECURE é uma aplicação simples para gerar senhas personalizadas, permitindo escolher o tamanho e os tipos de caracteres utilizados.

A geração é realizada localmente no navegador, utilizando a API criptográfica `crypto.getRandomValues()`.

## Funcionalidades

- Geração de senhas aleatórias.
- Definição do tamanho entre 4 e 64 caracteres.
- Inclusão de letras maiúsculas.
- Inclusão de letras minúsculas.
- Inclusão de números.
- Inclusão de símbolos.
- Cópia da senha para a área de transferência.
- Tema claro e escuro.
- Interface responsiva.

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- Web Crypto API

## Estrutura

```text
SECURE/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Execução

Não é necessária instalação.

Abra o arquivo `index.html` em um navegador compatível ou publique os arquivos em um serviço de hospedagem estática, como o GitHub Pages.

A geração de senhas depende da disponibilidade de `crypto.getRandomValues()` no navegador.

## Segurança e privacidade

- A geração acontece diretamente no navegador.
- Não utiliza serviços externos ou APIs de terceiros.
- Não possui banco de dados.
- Não armazena senhas.
- Não mantém histórico de senhas.
- Não envia informações para servidores.

As senhas existem apenas temporariamente durante o uso da aplicação.

## Licença

Projeto desenvolvido para fins de estudo e uso pessoal.
