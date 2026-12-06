-- Bring the Carpool table in line with schema.prisma (commit 5d9da15), which
-- replaced the TransportationType enum and the acceptsX payment flags with
-- free-form `transportationType` / `paymentType` strings.
--
-- This migration is additive and keeps existing data:
--   * transportationType: ENUM -> VARCHAR(191) (existing values are kept)
--   * paymentType: new column, backfilled from the old acceptsX flags
--   * meetingInstructions: NULLs become '' and the column becomes NOT NULL
--
-- The legacy columns acceptsCash/acceptsVenmo/acceptsApplePay/acceptsZelle and
-- message are left in place (they have defaults / are nullable, so inserts
-- still work). The next `prisma migrate dev` will offer to drop them; do that
-- deliberately once nobody needs the old data.

ALTER TABLE `Carpool`
    MODIFY `transportationType` VARCHAR(191) NOT NULL,
    ADD COLUMN `paymentType` VARCHAR(191) NOT NULL DEFAULT '';

UPDATE `Carpool`
SET `paymentType` = CASE
    WHEN `acceptsCash` THEN 'Cash'
    WHEN `acceptsVenmo` THEN 'Venmo'
    WHEN `acceptsApplePay` THEN 'Apple Pay'
    WHEN `acceptsZelle` THEN 'Zelle'
    ELSE ''
END;

ALTER TABLE `Carpool` ALTER COLUMN `paymentType` DROP DEFAULT;

UPDATE `Carpool` SET `meetingInstructions` = '' WHERE `meetingInstructions` IS NULL;

ALTER TABLE `Carpool` MODIFY `meetingInstructions` VARCHAR(191) NOT NULL;
