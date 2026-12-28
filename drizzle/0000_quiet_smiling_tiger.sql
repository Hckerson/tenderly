CREATE TABLE `pregnancies` (
	`id` text PRIMARY KEY NOT NULL,
	`lmp` text,
	`due_date` text NOT NULL,
	`dating_source` text NOT NULL,
	`scan_date` text,
	`gestational_days_at_scan` integer,
	`babies` integer DEFAULT 1 NOT NULL,
	`created_at` text NOT NULL,
	`ended_at` text
);
