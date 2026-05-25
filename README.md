# Casa Diu - Website

Bem-vindo ao website da **Casa Diu** - Associação Cultural e Recreativa!

## 📁 Estrutura de Pastas

```
Projeto-associação_casa_Diu/
├── index.html                 # Página principal
├── css/
│   ├── style.css             # Estilos principais e layout
│   └── responsive.css        # Media queries e responsividade
├── js/
│   └── main.js               # JavaScript para interatividade
├── img/
│   └── logo.png              # Logo da associação (ADICIONAR)
├── pages/
│   ├── sobre.html            # Página Sobre
│   ├── eventos.html          # Página Eventos
│   ├── seja-socio.html       # Página de Adesão
│   └── contato.html          # Página de Contato
├── assets/
│   └── dados.json            # Dados de notícias e eventos
└── README.md                 # Este arquivo
```

## 🎨 Design e Cores

O website foi desenvolvido com um design moderno e profissional, seguindo a estrutura similar ao [Casa de Goa](https://casadegoa.org/).

### Paleta de Cores:
- **Cor Primária (Vermelho)**: `#d4423c` - Logo, Botões e destaque
- **Cor Secundária (Verde)**: `#2c5f2d` - Acentos adicionais
- **Cor Terciária (Amarelo)**: `#ffc72c` - Botões de Ação
- **Cor Escura**: `#333333` - Texto principal
- **Cor Clara**: `#f5f5f5` - Fundos secundários

## 📄 Páginas Disponíveis

### 1. **Página Principal (index.html)**
- Hero banner com chamada para ação
- Seção de últimas notícias
- Próximos eventos
- Informações gerais
- Links para redes sociais

### 2. **Sobre (pages/sobre.html)**
- História da associação
- Missão e visão
- Objetivos principais
- Atividades e programas
- Informações de adesão

### 3. **Eventos (pages/eventos.html)**
- Lista completa de eventos
- Filtros por período (para desenvolvimento futuro)
- Newsletter para inscrição
- Formulário de subscrição

### 4. **Seja Sócio (pages/seja-socio.html)**
- Vantagens de ser sócio
- Processo de adesão em 4 passos
- Categorias de associação com preços
- Formulário de inscrição
- Planos: Sócio Pleno, Familiar e Jovem

### 5. **Contato (pages/contato.html)**
- Informações de contato
- Horários de funcionamento
- Formulário de contato
- Redes sociais
- Seção preparada para mapa

## 🔧 Funcionalidades

### JavaScript (main.js)
- **Menu Responsivo**: Toggle para dispositivos móveis
- **Carregamento Dinâmico**: Notícias e eventos carregados do arquivo `dados.json`
- **Formatação de Datas**: Datas em português
- **Scroll Suave**: Animações ao scroll
- **Validação de Formulários**: Confirmação de envio

### CSS Responsivo
- **Desktop**: Layout em grid para melhor utilização de espaço
- **Tablets (≤768px)**: Adaptação para telas médias
- **Celulares (≤480px)**: Layout em coluna única
- **Super Pequeno (≤360px)**: Otimização extrema

## 📝 Personalizações Necessárias

### 1. **Logo (img/logo.png)**
Adicione seu logo da associação na pasta `img/`:
- Tamanho recomendado: 200x200px (será exibido em 50x50px)
- Formato: PNG com fundo transparente

### 2. **Informações de Contato**
Edite os seguintes arquivos e atualize:
- **index.html**: Telefone, email e endereço
- **pages/contato.html**: Informações completas
- **assets/dados.json**: Dados da associação

### 3. **Redes Sociais**
Atualize os links nas seções de footer em todos os arquivos HTML:
- Facebook
- Instagram
- LinkedIn
- YouTube

### 4. **Notícias e Eventos**
Edite o arquivo `assets/dados.json` para adicionar suas notícias e eventos:
```json
{
  "news": [
    {
      "id": 1,
      "date": "2026-05-25",
      "title": "Sua Notícia",
      "description": "Descrição da notícia"
    }
  ],
  "events": [
    {
      "id": 1,
      "date": "2026-06-15",
      "title": "Seu Evento",
      "description": "Descrição do evento",
      "location": "Local do evento"
    }
  ]
}
```

## 🚀 Como Utilizar

1. **Abrir no Navegador**:
   - Clique duplo em `index.html` ou arraste para o navegador

2. **Editar Conteúdo**:
   - Abra os arquivos HTML em um editor de texto
   - Edite os textos, cores e informações conforme necessário

3. **Adicionar Imagens**:
   - Coloque imagens na pasta `img/`
   - Referencie com: `<img src="img/sua-imagem.png">`

4. **Deploy (Publicar Online)**:
   - Coloque todos os arquivos em um servidor web
   - Mantenha a estrutura de pastas

## 💻 Recomendações

### Editores Recomendados:
- VS Code
- Sublime Text
- Notepad++

### Navegadores Testados:
- Chrome/Edge (recomendado)
- Firefox
- Safari
- Mobile browsers

### Próximas Melhorias Sugeridas:
1. Integrar com um banco de dados para gerenciar eventos/notícias
2. Adicionar sistema de blog
3. Integrar pagamento online para associações
4. Adicionar mapa interativo de localização
5. Implementar sistema de reservas para eventos
6. Adicionar galeria de fotos
7. Newsletter automatizada
8. Página em English

## 📞 Suporte

Para dúvidas ou modificações no website, consulte a documentação dos arquivos individuais ou entre em contato através do formulário de contato do site.

---

**Desenvolvido com ❤️ para Casa Diu**

© 2026 - Casa Diu. Todos os direitos reservados.
