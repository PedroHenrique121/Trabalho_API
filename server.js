const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let animes = [
	{ id: 1, nome: 'Kimetsu', codigo: 890 },
	{ id: 2, nome: 'One Piece', codigo: 1523 },
	{ id: 3, nome: 'Naruto', codigo: 2110 },
	{ id: 4, nome: 'Thanos', codigo: 1805 }
];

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
	const pares = animes.filter(a => a.codigo % 2 === 0);
	if (pares.length > 0) {
		res.json(pares);
	} else {
		res.status(404).json({ error: 'Nenhum anime com código par encontrado.' });
	}
});

app.get('/anime/impar', (req, res) => {
	const impares = animes.filter(a => a.codigo % 2 !== 0);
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

app.post('/anime', (req, res) => {
	const { nome, codigo } = req.body;
	if (!nome || !codigo) {
		return res.status(400).json({ error: 'Nome e código são obrigatórios.' });
	}
	const novoAnime = {
		id: animes.length + 1,
		nome,
		codigo
	};
	animes.push(novoAnime);
	res.status(201).json(novoAnime);
});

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
