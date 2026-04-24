-- --------------------------------------------------------
-- Servidor:                     127.0.0.1
-- Versão do servidor:           12.2.1-MariaDB - MariaDB Server
-- OS do Servidor:               Win64
-- HeidiSQL Versão:              12.15.0.7171
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;


-- Copiando estrutura do banco de dados para db_top_player
CREATE DATABASE IF NOT EXISTS `db_top_player` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_uca1400_ai_ci */;
USE `db_top_player`;

-- Copiando estrutura para tabela db_top_player.jogos
CREATE TABLE IF NOT EXISTS `jogos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nome` varchar(120) NOT NULL,
  `genero` varchar(80) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=35 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- Copiando dados para a tabela db_top_player.jogos: ~4 rows (aproximadamente)
INSERT INTO `jogos` (`id`, `nome`, `genero`) VALUES
	(1, 'Call of Duty', 'FPS'),
	(2, 'Fortnite', 'Battle Royale'),
	(3, 'Warzone', 'Battle Royale'),
	(30, 'JogoSemPartidas_1776862449622', NULL);

-- Copiando estrutura para tabela db_top_player.partidas
CREATE TABLE IF NOT EXISTS `partidas` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `jogo_id` int(11) NOT NULL,
  `player_id` int(11) NOT NULL,
  `pontos` int(11) NOT NULL,
  `data_partida` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `jogo_id` (`jogo_id`),
  KEY `player_id` (`player_id`),
  CONSTRAINT `1` FOREIGN KEY (`jogo_id`) REFERENCES `jogos` (`id`) ON DELETE CASCADE,
  CONSTRAINT `2` FOREIGN KEY (`player_id`) REFERENCES `players` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=41 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- Copiando dados para a tabela db_top_player.partidas: ~24 rows (aproximadamente)
INSERT INTO `partidas` (`id`, `jogo_id`, `player_id`, `pontos`, `data_partida`) VALUES
	(1, 1, 1, 100, '2026-04-17 12:53:01'),
	(6, 1, 1, 100, '2026-04-22 12:02:43'),
	(7, 1, 1, 0, '2026-04-22 12:02:43'),
	(8, 1, 1, -10, '2026-04-22 12:06:17'),
	(9, 1, 1, 100, '2026-04-22 12:06:17'),
	(10, 1, 1, 0, '2026-04-22 12:06:17'),
	(11, 1, 1, -10, '2026-04-22 12:26:38'),
	(12, 1, 1, 100, '2026-04-22 12:26:38'),
	(13, 1, 1, 0, '2026-04-22 12:26:38'),
	(14, 1, 1, -10, '2026-04-22 12:30:37'),
	(15, 1, 1, 100, '2026-04-22 12:30:37'),
	(16, 1, 1, 0, '2026-04-22 12:30:37'),
	(17, 1, 1, -10, '2026-04-22 12:34:59'),
	(18, 1, 1, 100, '2026-04-22 12:35:00'),
	(19, 1, 1, 0, '2026-04-22 12:35:00'),
	(20, 1, 1, -10, '2026-04-22 12:40:13'),
	(21, 1, 1, 100, '2026-04-22 12:40:13'),
	(22, 1, 1, 0, '2026-04-22 12:40:13'),
	(29, 1, 1, -10, '2026-04-22 12:54:17'),
	(30, 1, 1, 100, '2026-04-22 12:54:17'),
	(31, 1, 1, 0, '2026-04-22 12:54:17'),
	(38, 1, 1, -10, '2026-04-24 11:15:49'),
	(39, 1, 1, 100, '2026-04-24 11:15:49'),
	(40, 1, 1, 0, '2026-04-24 11:15:49');

-- Copiando estrutura para tabela db_top_player.players
CREATE TABLE IF NOT EXISTS `players` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nick` varchar(120) NOT NULL,
  `plataforma` enum('PC','PS','XBOX','MOBILE','NINTENDO','OUTROS') DEFAULT 'OUTROS',
  `criado_em` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=42 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- Copiando dados para a tabela db_top_player.players: ~4 rows (aproximadamente)
INSERT INTO `players` (`id`, `nick`, `plataforma`, `criado_em`) VALUES
	(1, 'Claudio', 'XBOX', '2026-03-27 18:39:21'),
	(2, 'Enzo', 'PS', '2026-03-27 18:39:35'),
	(35, 'RankingDelay_1776862449852', 'MOBILE', '2026-04-22 12:54:09'),
	(40, 'RankingDelay_1777029342451', 'MOBILE', '2026-04-24 11:15:42');

-- Copiando estrutura para tabela db_top_player.usuarios
CREATE TABLE IF NOT EXISTS `usuarios` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nome` varchar(120) NOT NULL,
  `email` varchar(150) NOT NULL,
  `senha_hash` varchar(255) NOT NULL,
  `criado_em` timestamp NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=41 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- Copiando dados para a tabela db_top_player.usuarios: ~8 rows (aproximadamente)
INSERT INTO `usuarios` (`id`, `nome`, `email`, `senha_hash`, `criado_em`) VALUES
	(1, 'Victor', 'victor@gmail.com', '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4', '2026-03-13 17:29:51'),
	(4, 'carlos', 'carlos@gmail.com', '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4', '2026-03-27 17:51:05'),
	(5, 'josé', 'jose@gmail.com', '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4', '2026-03-27 17:54:44'),
	(6, 'Luan', 'luan@gmail.com', '03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4', '2026-03-27 19:09:24'),
	(7, 'Fulano Atualizado', 'teste_1775843372591@exemplo.com', '55a5e9e78207b4df8699d60886fa070079463547b095d1a05bc719bb4e6cd251', '2026-04-10 17:49:32'),
	(8, 'Fulano Atualizado', 'teste_1775843650291@exemplo.com', '55a5e9e78207b4df8699d60886fa070079463547b095d1a05bc719bb4e6cd251', '2026-04-10 17:54:10'),
	(9, 'Fulano Atualizado', 'teste_1775844146674@exemplo.com', '55a5e9e78207b4df8699d60886fa070079463547b095d1a05bc719bb4e6cd251', '2026-04-10 18:02:26'),
	(12, 'Fulano Atualizado', 'teste_1775846842907@exemplo.com', '55a5e9e78207b4df8699d60886fa070079463547b095d1a05bc719bb4e6cd251', '2026-04-10 18:47:22');

-- Copiando estrutura para view db_top_player.vw_ranking_por_jogo
-- Criando tabela temporária para evitar erros de dependência de VIEW
CREATE TABLE `vw_ranking_por_jogo` 
);

-- Removendo tabela temporária e criando a estrutura VIEW final
DROP TABLE IF EXISTS `vw_ranking_por_jogo`;
CREATE ALGORITHM=UNDEFINED SQL SECURITY DEFINER VIEW `vw_ranking_por_jogo` AS SELECT 
  p.id,
  SUM(p.pontos) AS total_de_pontos,
  j.nome AS jogo_nome, 
  p.player_id,
  pl.nick, 
  pl.plataforma,
  COUNT(*) AS total_de_partida
FROM partida p
JOIN jogos j ON j.id = p.jogo_id
JOIN player pl ON pl.id = p.player_id
GROUP BY p.id, j.nome, p.player_id, pl.nick, pl.plataforma
ORDER BY total_de_pontos DESC 
;

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
