# Chaveiro Pacto

Aplicação web responsiva para controlar imóveis, chaveiros, retiradas e devoluções de chaves em tempo real.

## Funcionalidades

- Cadastro, edição e exclusão de apartamentos, casas, sobrados, salas e barracões.
- Cadastro automático do imóvel em um chaveiro disponível.
- Cadastro e exclusão manual de posições do chaveiro.
- Registro de vários imóveis na mesma retirada usando a tecla `+`.
- Corretores e atendentes editáveis pelo próprio sistema.
- Busca, filtros, devolução rápida e alerta após 1h30 de retirada.
- Exclusão automática somente das movimentações devolvidas há mais de 24 horas.
- Sincronização em tempo real entre os usuários com Supabase.

## 1. Preparar o Supabase

1. Crie um projeto em [supabase.com](https://supabase.com/).
2. Abra **SQL Editor**.
3. Cole e execute todo o conteúdo de `supabase.sql`.
4. Abra **Integrations > Cron** e ative o módulo Cron.
5. Volte ao **SQL Editor**, cole e execute `supabase-cron.sql`.
6. Em **Project Settings > API**, guarde o **Project URL** e a chave **anon public**.

O Cron remove a cada 10 minutos somente registros que estão como `Devolvido` há pelo menos 24 horas. O navegador também faz essa verificação enquanto o sistema está aberto.

## 2. Publicar no GitHub

O arquivo `config.js`, a planilha original e a pasta gerada `dist` estão no `.gitignore` e não serão enviados.

### Pelo GitHub Desktop

1. Abra o GitHub Desktop.
2. Selecione **File > Add local repository**.
3. Escolha esta pasta do projeto.
4. Crie o primeiro commit.
5. Clique em **Publish repository**.

### Pelo terminal

```bash
git add .
git commit -m "Publica Chaveiro Pacto"
git branch -M main
git remote add origin URL_DO_REPOSITORIO
git push -u origin main
```

## 3. Publicar no Vercel

1. Acesse [vercel.com/new](https://vercel.com/new) e importe o repositório do GitHub.
2. O arquivo `vercel.json` já define o comando de compilação e a pasta final.
3. Em **Environment Variables**, cadastre:
   - `SUPABASE_URL`: Project URL do Supabase.
   - `SUPABASE_ANON_KEY`: chave anon public do Supabase.
4. Clique em **Deploy**.

Não coloque a chave `service_role` no frontend ou no GitHub. O site usa somente a chave pública `anon` protegida pelas políticas do banco.

## Uso local

Para usar o Supabase localmente, copie `config.example.js` para `config.js` e preencha as duas informações. Sem elas, o sistema funciona apenas neste navegador e não sincroniza outros usuários.

## Arquivos principais

- `index.html`: entrada do site.
- `styles.css`: aparência e responsividade.
- `app.js`: regras do sistema e conexão em tempo real.
- `seed-data.js`: imóveis e chaveiros importados da planilha.
- `supabase.sql`: tabelas, políticas e funções do banco.
- `supabase-cron.sql`: limpeza automática das devoluções antigas.
- `scripts/build.mjs`: geração segura dos arquivos para o Vercel.
- `vercel.json`: configuração da publicação.
