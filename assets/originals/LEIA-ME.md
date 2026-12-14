# Fotos originais — pasta de entrada

Coloque aqui as fotografias originais do proprietário, **com o nome-base
exato** do arquivo do site (qualquer extensão: `.jpg`, `.png`, `.heic`, `.webp`):

- `hero.` — fachada/área externa ampla do hero
- `fachada.` — fachada (seção "O Espaço" e fundo do Contato)
- `piscina-criancas.` — Day Use / festa infantil / galeria-09
- `churrasqueira.` — churrasqueira/fogão a lenha (Experiências)
- `acomodacoes.` — quarto da hospedagem (Pernoite / galeria-10)
- `cozinha.` — cozinha das acomodações (Pernoite)
- `pergolado.` — pergolado/gramado (Eventos / galeria-06)
- `pergolado-detalhe.` — pergolado em detalhe (Experiências)
- `noite.` — ambiente noturno (Pernoite / Eventos / galeria-04)

Depois rode, na raiz do projeto:

```powershell
python scripts/prepare-images.py
```

O script converte para WebP em `assets/images/` com o **mesmo nome**
(preservando proporções, sem cortes), sincroniza as cópias da galeria
(galeria-09 e galeria-10) e **não exige nenhuma alteração no site**.

Requisitos e resoluções recomendadas por arquivo: ver a tabela no
`README.md` (seção "Receber as fotografias originais").
