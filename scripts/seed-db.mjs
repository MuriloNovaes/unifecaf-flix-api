import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// Parseando DATABASE_URL
const dbUrl = new URL(process.env.DATABASE_URL);
const sslConfig = dbUrl.hostname === 'localhost' || dbUrl.hostname === '127.0.0.1'
  ? false
  : { rejectUnauthorized: true };

const connection = await mysql.createConnection({
  host: dbUrl.hostname,
  user: dbUrl.username,
  password: dbUrl.password,
  database: dbUrl.pathname.slice(1),
  ssl: sslConfig,
});

// Script SQL para popular a tabela de filmes
const filmes = [
  { titulo: 'Inception', sinopse: 'Um ladrão que rouba segredos corporativos através da tecnologia de compartilhamento de sonhos.', ano: 2010, genero: 'Ficção Científica', nota: 9 },
  { titulo: 'The Dark Knight', sinopse: 'Batman enfrenta o Coringa, um criminoso caótico que aterroriza Gotham City.', ano: 2008, genero: 'Ação', nota: 9 },
  { titulo: 'Pulp Fiction', sinopse: 'Histórias entrelaçadas de criminosos, boxeadores e gângsteres em Los Angeles.', ano: 1994, genero: 'Crime', nota: 8 },
  { titulo: 'Forrest Gump', sinopse: 'A vida extraordinária de um homem com deficiência intelectual que muda a história.', ano: 1994, genero: 'Drama', nota: 8 },
  { titulo: 'The Matrix', sinopse: 'Um hacker descobre que a realidade é uma simulação controlada por máquinas.', ano: 1999, genero: 'Ficção Científica', nota: 9 },
  { titulo: 'Interstellar', sinopse: 'Astronautas viajam através de um buraco de minhoca em busca de um novo lar para a humanidade.', ano: 2014, genero: 'Ficção Científica', nota: 9 },
  { titulo: 'The Shawshank Redemption', sinopse: 'Um homem inocente em prisão perpétua planeja sua fuga ao longo de décadas.', ano: 1994, genero: 'Drama', nota: 9 },
  { titulo: 'Gladiator', sinopse: 'Um general romano se torna escravo e luta pela liberdade na arena.', ano: 2000, genero: 'Ação', nota: 8 },
  { titulo: 'The Godfather', sinopse: 'A saga de uma família mafiosa e a transferência de poder entre gerações.', ano: 1972, genero: 'Crime', nota: 9 },
  { titulo: 'Avatar', sinopse: 'Um soldado paralítico é enviado para colonizar um planeta alienígena.', ano: 2009, genero: 'Ficção Científica', nota: 8 },
];

try {
  for (const filme of filmes) {
    await connection.execute(
      'INSERT INTO filmes (titulo, sinopse, ano, genero, nota) VALUES (?, ?, ?, ?, ?)',
      [filme.titulo, filme.sinopse, filme.ano, filme.genero, filme.nota]
    );
  }
  console.log('✅ Banco de dados populado com sucesso!');
} catch (error) {
  console.error('❌ Erro ao popular banco de dados:', error.message);
} finally {
  await connection.end();
}
