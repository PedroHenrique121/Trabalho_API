const express = require('express');
const app = express();
const port = 2100;

app.use(express.json());

let animes = [
	{ id: 1, nome: 'Kimetsu', codigo: 890, idadeC: 14  },
	{ id: 2, nome: 'One Piece', codigo: 1523, idadeC: 14 },
	{ id: 3, nome: 'Naruto', codigo: 2110, idadeC: 14 },
	{ id: 4, nome: 'Food Wars', codigo: 1805, idadeC: 16 }
];

app.get('/anime/QTD', (req, res) => {
    res.json("A Quantidade de animes é: "+animes.length)
});
app.get('/anime/media', (req, res) => {
  const soma = animes.reduce((acc, a) => acc + a.idadeC, 0);
  const media = soma / animes.length;
res.json("A media das idades é: "+ media)});

app.get('/anime', (req, res) => {
	res.json(animes);
});

app.get('/anime/primeira', (req, res) => {
	if (animes.length > 0) {
		res.json(animes[0]);
	} else {
		res.status(404).json({ error: 'Anime não encontrado.' });
	}
});

app.get('/anime/ultima', (req, res) => {
	if (animes.length > 0) {
		res.json(animes[animes.length - 1]);
	} else {
		res.status(404).json({ error: 'Anime não encontrado.' });
	}
});

app.get('/anime/par', (req, res) => {
	const pares = animes.filter(a => (a.codigo +1) % 2 === 0);
	if (pares.length > 0) {
		res.json(pares);
	} else {
		res.status(404).json({ error: 'Nenhum anime com código par encontrado.' });
	}
});

app.get('/anime/impar', (req, res) => {
	const impares = animes.filter(a => (a.codigo+1) % 2 !== 0);
	if (impares.length > 0) {
		res.json(impares);
	} else {
		res.status(404).json({ error: 'Nenhum anime com código ímpar encontrado.' });
	}
});

app.get('/anime/:id', (req, res) => {
	const id = parseInt(req.params.id);
	const anime = animes.find(a => a.id === id);
	if (anime) {
		res.json(anime);
	} else {
		res.status(404).json({ error: 'Anime não encontrado.' });
	}
});

app.post('/anime/inserir', (req, res) => {
	let ADDAnimes;
		if(Array.isArray(req.body)){
		ADDAnimes = req.body;
	}else{
		ADDAnimes = [req.body];

	}
	ADDAnimes.forEach(item =>{

		animes.push({
			id: animes.length + 1,
			nome: item.nome,
			codigo: item.codigo,
			idadeC: item.idadeC
		});
	});
	 res.json(animes);
})


app.put('/anime/:id', (req, res) => {
	const id = parseInt(req.params.id);
	const { nome, codigo } = req.body;
	const anime = animes.find(a => a.id === id);
	if (anime) {
		if (nome) anime.nome = nome;
		if (codigo) anime.codigo = codigo;
		res.json(anime);
	} else {
		res.status(404).json({ error: 'Anime não encontrado.' });
	}
});

app.delete('/anime/:id', (req, res) => {
	const id = parseInt(req.params.id);
	const index = animes.findIndex(a => a.id === id);
	if (index !== -1) {
		const animeDeletado = animes.splice(index, 1);
		res.json(animeDeletado[0]);
	} else {
		res.status(404).json({ error: 'Anime não encontrado.' });
	}
});

app.listen(port, () => {
	console.log(`Servidor em execução: http://localhost:${port}`);
});
/*{
        "id": 34,
        "nome":"Kakegurui",
        "codigo": 1231,
        "idadeC": 18
    },
    {
        "id": 33,
        "nome":"Shigenki no kyojin",
        "codigo": 3421,
        "idadeC": 11
    }
]*/
