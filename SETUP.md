# 🎨 INSTRUÇÕES DE CONFIGURAÇÃO - Casa Diu Website

## Passo 1: Adicionar a Logo

A logo da Casa Diu está anexada e pronta para ser adicionada ao site.

### Como adicionar:
1. Salve a imagem do logo com o nome: **logo.png**
2. Coloque o arquivo na pasta: **`img/`**

O logo será automaticamente exibido em:
- Navegação (50x50px)
- Será redimensionado automaticamente pelo CSS

**Dica**: Se tiver uma logo em outro formato (JPG, SVG), salve também como PNG.

---

## Passo 2: Personalizar Informações

### Arquivo: `index.html` (Página Principal)
Procure e atualize:
- Endereço (Calçada do Livramento, etc.)
- Telefone: `+351 21 0000 000`
- Email: `geral@casadiu.pt`

### Arquivo: `pages/contato.html`
Atualize a seção "Informações de Contato":
- Localização completa
- Telefone
- Email
- Horários de funcionamento

### Arquivo: `assets/dados.json`
Substitua pelos seus dados:
```json
"info": {
    "name": "Casa Diu",
    "email": "seu-email@casadiu.pt",
    "phone": "+351 21 XXXX XXX",
    "address": "Seu Endereço",
    "city": "Sua Cidade"
}
```

---

## Passo 3: Adicionar Notícias e Eventos

### Arquivo: `assets/dados.json`

#### Adicionar Notícia:
```json
{
    "id": 5,
    "date": "2026-06-01",
    "title": "Título da Notícia",
    "description": "Descrição breve da notícia",
    "content": "Conteúdo completo (opcional)"
}
```

#### Adicionar Evento:
```json
{
    "id": 6,
    "date": "2026-08-15",
    "title": "Nome do Evento",
    "description": "Descrição do evento",
    "location": "Local onde acontece"
}
```

---

## Passo 4: Redes Sociais

### Arquivo: `index.html` e todos os arquivos da pasta `pages/`

Procure por:
```html
<a href="#" class="social-icon">f</a>  <!-- Facebook -->
<a href="#" class="social-icon">in</a> <!-- LinkedIn -->
<a href="#" class="social-icon">ig</a> <!-- Instagram -->
<a href="#" class="social-icon">yt</a> <!-- YouTube -->
```

Substitua `#` pelos seus links:
```html
<a href="https://facebook.com/casadiu" class="social-icon">f</a>
<a href="https://instagram.com/casadiu" class="social-icon">ig</a>
<!-- etc -->
```

---

## Passo 5: Configuração de Email

Para que os formulários de contato e inscrição funcionem de verdade:

### Opção 1: Usar Formspree (Recomendado - Grátis)
1. Acesse: https://formspree.io/
2. Crie uma conta
3. Crie um novo formulário
4. Copie o ID do formulário
5. Em cada formulário HTML, adicione:
```html
<form action="https://formspree.io/f/SEU_ID" method="POST">
    <!-- campos do formulário -->
</form>
```

### Opção 2: Backend próprio
Se tiver um servidor, configure um script PHP/Node.js para processar os formulários.

---

## Passo 6: Domínio e Hosting (Publicação)

### Para publicar o site:

1. **Compre um domínio** (ex: casadiu.pt)
   - Recomendado: GoDaddy, Namecheap, Reg.pt

2. **Escolha um hosting**
   - Recomendado: Hostinger, Bluehost, ou similar
   - Mínimo: 1GB espaço, suporte a PHP (opcional)

3. **Upload dos arquivos**
   - Use FTP ou File Manager do hosting
   - Mantenha a mesma estrutura de pastas

4. **Domínio aponta para Hosting**
   - Configure os DNS no provedor do domínio

---

## Passo 7: SEO (Otimização para Buscas)

### Arquivo: `index.html` (e duplicar em outras páginas)

Adicione meta tags na seção `<head>`:
```html
<meta name="description" content="Casa Diu - Associação Cultural e Recreativa. Conheça nossa história, eventos e se torne membro.">
<meta name="keywords" content="Casa Diu, Associação, Cultural, Recreativa, Portugal">
<meta property="og:title" content="Casa Diu - Associação Cultural e Recreativa">
<meta property="og:description" content="Associação dedicada à preservação da cultura de Diu">
<meta property="og:image" content="img/logo.png">
```

---

## 🎯 Checklist de Configuração

- [ ] Logo adicionada em `img/logo.png`
- [ ] Informações de contato atualizadas
- [ ] Endereço preenchido
- [ ] Telefone atualizado
- [ ] Email da associação configurado
- [ ] Notícias e eventos adicionados em `dados.json`
- [ ] Redes sociais linkadas
- [ ] Horários de funcionamento corretos
- [ ] Links de formulários configurados
- [ ] Meta tags de SEO adicionadas
- [ ] Testado em navegador (desktop + mobile)

---

## 🚨 Problemas Comuns

### Logo não aparece:
- Verifique se o arquivo está em `img/logo.png`
- Verifique a extensão (deve ser .png)
- Limpe o cache do navegador (Ctrl+Shift+Del)

### Formulários não funcionam:
- Configure com Formspree (veja Passo 5)
- Ou implemente backend próprio

### Site não é responsivo:
- Adicione a meta viewport (já está no código)
- Teste em `F12 > Toggle device toolbar`

### Links internos quebrados:
- Verifique os caminhos relativos (`../`)
- De index.html para pages: `pages/sobre.html`
- De pages para index: `../index.html`

---

## 📚 Recursos Úteis

- **Paleta de Cores**: https://coolors.co/
- **Icons**: https://www.flaticon.com/
- **Imagens Stock**: https://unsplash.com/ ou https://www.pexels.com/
- **Validador HTML**: https://validator.w3.org/
- **Teste de Responsividade**: https://responsivedesignchecker.com/

---

## ✅ Próximos Passos

1. Preencha todas as informações conforme a checklist
2. Teste o site em diferentes navegadores
3. Teste em celular
4. Configure o domínio e hosting
5. Publicar online
6. Monitore com Google Analytics
7. Faça backups regulares

---

**Parabéns! Seu website está pronto para começar! 🎉**

Qualquer dúvida, consulte o `README.md` ou entre em contato.
