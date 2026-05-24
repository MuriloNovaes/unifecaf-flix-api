CREATE TABLE `filmes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`titulo` varchar(255) NOT NULL,
	`sinopse` text NOT NULL,
	`ano` int NOT NULL,
	`genero` varchar(100) NOT NULL,
	`nota` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `filmes_id` PRIMARY KEY(`id`)
);
