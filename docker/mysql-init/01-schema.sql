-- =====================================================
-- Script SQL para criação do banco de dados
-- UniFECAF Flix - Sistema de Controle de Filmes
-- =====================================================

-- Remove o banco se existir e cria um novo
DROP DATABASE IF EXISTS unifecaf_flix;
CREATE DATABASE unifecaf_flix CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE unifecaf_flix;

-- =====================================================
-- Tabela: filmes
-- Descrição: Armazena informações dos filmes
-- =====================================================
CREATE TABLE filmes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    sinopse TEXT NOT NULL,
    duracao INT NOT NULL COMMENT 'Duração em minutos',
    data_lancamento DATE NOT NULL,
    foto_capa VARCHAR(500),
    valor_unitario DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_nome (nome)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Inserção de dados de exemplo
-- =====================================================
INSERT INTO filmes (nome, sinopse, duracao, data_lancamento, foto_capa, valor_unitario) VALUES
('Matrix', 'Um hacker descobre a verdade chocante sobre sua realidade e seu papel na guerra contra seus controladores.', 136, '1999-03-31', 'https://m.media-amazon.com/images/I/51EG732BV3L._AC_.jpg', 19.90),
('O Senhor dos Anéis: A Sociedade do Anel', 'Um hobbit e seus amigos embarcam em uma jornada épica para destruir um anel poderoso e salvar a Terra Média.', 178, '2001-12-19', 'https://m.media-amazon.com/images/I/51Qvs9i5a%2BL._AC_.jpg', 24.90),
('Interestelar', 'Uma equipe de exploradores viaja através de um buraco de minhoca no espaço na tentativa de garantir a sobrevivência da humanidade.', 169, '2014-11-07', 'https://m.media-amazon.com/images/I/A1JVqNMI7UL._AC_SL1500_.jpg', 22.90),
('Inception', 'Um ladrão que rouba segredos corporativos através do uso da tecnologia de compartilhamento de sonhos recebe a tarefa inversa de plantar uma ideia.', 148, '2010-07-16', 'https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_SL1500_.jpg', 21.90),
('Pulp Fiction', 'Várias histórias se entrelaçam envolvendo criminosos de Los Angeles, incluindo dois assassinos, um boxeador e um casal de ladrões.', 154, '1994-10-14', 'https://m.media-amazon.com/images/I/71c05lTE03L._AC_SL1024_.jpg', 18.90),
('Clube da Luta', 'Um funcionário de escritório insone e um fabricante de sabão desinibido formam um clube de luta underground que evolui para muito mais.', 139, '1999-10-15', 'https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg', 19.90),
('Forrest Gump', 'As presidências de Kennedy e Johnson, a Guerra do Vietnã e outros eventos históricos se desenrolam da perspectiva de um homem do Alabama.', 142, '1994-07-06', 'https://m.media-amazon.com/images/I/51WN0XIM3rL._AC_.jpg', 17.90),
('O Poderoso Chefão', 'O patriarca envelhecido de uma dinastia do crime organizado transfere o controle de seu império clandestino para seu filho relutante.', 175, '1972-03-24', 'https://m.media-amazon.com/images/I/41+HJI3sTaL._AC_.jpg', 16.90),
('Gladiador', 'Um ex-general romano busca vingança contra o corrupto imperador que assassinou sua família e o enviou para a escravidão.', 155, '2000-05-05', 'https://m.media-amazon.com/images/I/51XMHK7c8LL._AC_.jpg', 20.90),
('Parasita', 'Ganância e discriminação de classes ameaçam a relação simbiótica recém-formada entre a família Kim, rica e a família Park, pobre.', 132, '2019-05-30', 'https://m.media-amazon.com/images/I/71GnTK44ekL._AC_SL1000_.jpg', 23.90);

-- =====================================================
-- Verificação dos dados inseridos
-- =====================================================
SELECT 'Dados inseridos com sucesso!' AS status;
SELECT COUNT(*) AS total_filmes FROM filmes;
