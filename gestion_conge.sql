-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1
-- Généré le : sam. 16 août 2025 à 14:38
-- Version du serveur : 10.4.32-MariaDB
-- Version de PHP : 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `gestion_conge`
--

-- --------------------------------------------------------

--
-- Structure de la table `conge`
--

CREATE TABLE `conge` (
  `id` bigint(20) NOT NULL,
  `date_debut` date DEFAULT NULL,
  `date_fin` date DEFAULT NULL,
  `id_employer` bigint(20) DEFAULT NULL,
  `motif` varchar(255) DEFAULT NULL,
  `statut` varchar(255) DEFAULT NULL,
  `type` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `conge`
--

INSERT INTO `conge` (`id`, `date_debut`, `date_fin`, `id_employer`, `motif`, `statut`, `type`) VALUES
(3, '0002-02-22', '0001-11-11', 14, 'zzzz', 'VALIDÉ', 'Urgence'),
(6, '2025-07-22', '2025-07-29', 3, 'mLADE', 'REFUSÉ', 'Maladie'),
(7, '1111-11-11', '0222-07-07', 9653663, 'ss', 'VALIDÉ', 'Annuel'),
(8, '0022-02-22', '0033-03-31', 9, 'qqqqqqqqqqqq', 'VALIDÉ', 'Maladie'),
(9, '0020-02-20', '0007-07-07', 22, 'a', 'VALIDÉ', 'Annuel'),
(10, '2025-07-22', '2025-07-29', 55, 'a', 'VALIDÉ', 'Maladie'),
(11, '2024-04-25', '2025-07-25', 7, '20', 'REFUSÉ', 'Annuel'),
(12, '2024-04-25', '2025-07-25', 7, '20', 'REFUSÉ', 'Annuel'),
(13, '2024-08-07', '2025-08-08', 2, 'nhb nekhou kongi    ', 'VALIDÉ', 'Maladie'),
(14, '2025-09-22', '2025-09-25', 3, 'aaaaa', 'REFUSÉ', 'Maladie'),
(15, '2025-08-26', '2025-08-30', 2, 'urgance', 'EN_ATTENTE', 'Annuel');

-- --------------------------------------------------------

--
-- Structure de la table `employe`
--

CREATE TABLE `employe` (
  `id` bigint(20) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `nom` varchar(255) DEFAULT NULL,
  `prenom` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `employe`
--

INSERT INTO `employe` (`id`, `email`, `nom`, `prenom`, `role`) VALUES
(5, 'kh@gmail.com', 'ka', 'lil', 'employe'),
(9653663, 'khalil@gmail.com', 'khalil', 'benameur', 'employer'),
(9653666, 'mohamed@gmail.com', 'mohamed', 'ben', 'employe');

-- --------------------------------------------------------

--
-- Structure de la table `type_conge`
--

CREATE TABLE `type_conge` (
  `id` bigint(20) NOT NULL,
  `nom` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `nom` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `email`, `nom`, `password`, `role`) VALUES
(15, 'bk@gmail.com', 'aa', 'll', 'EMPLOYE'),
(19, 'L', 'JZ', 'aa', '1'),
(22, 'admin123', 'admin', 'admin', 'ADMIN'),
(23, 'on', 'on', 'on', 'EMPLOYE'),
(24, 'aa', 'khalil', 'aa', 'EMPLOYE'),
(25, 'kk', 'h', 'qq', 'EMPLOYE'),
(26, 'a', 'zz', 'a', 'EMPLOYE'),
(27, '', '', '', 'EMPLOYE'),
(28, 'khalil', 'khalil', 'khalil', 'EMPLOYE'),
(29, 'aa@gmail.com', 'khalil', '111', 'EMPLOYE'),
(30, 'iiii@gmail.com', 'khalil', 'll', 'EMPLOYE'),
(31, 'khaliojjj@gmail.com', 'll', 'pp', 'EMPLOYE');

-- --------------------------------------------------------

--
-- Structure de la table `users_seq`
--

CREATE TABLE `users_seq` (
  `next_val` bigint(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `users_seq`
--

INSERT INTO `users_seq` (`next_val`) VALUES
(1);

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `conge`
--
ALTER TABLE `conge`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `employe`
--
ALTER TABLE `employe`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `type_conge`
--
ALTER TABLE `type_conge`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `conge`
--
ALTER TABLE `conge`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT pour la table `employe`
--
ALTER TABLE `employe`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9653667;

--
-- AUTO_INCREMENT pour la table `type_conge`
--
ALTER TABLE `type_conge`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
