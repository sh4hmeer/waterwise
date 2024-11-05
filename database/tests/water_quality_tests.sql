USE test_template_db;

-- DROP all procedures before initiating
DROP PROCEDURE IF EXISTS test_primary_key_constraint;
DROP PROCEDURE IF EXISTS test_not_null_constraint;
DROP PROCEDURE IF EXISTS test_ph_range;


DELIMITER // 

CREATE PROCEDURE test_primary_key_constraint()
BEGIN
    DECLARE result_message VARCHAR(255);
    DECLARE constraint_passed BOOLEAN DEFAULT FALSE;

    -- Declare a handler for SQL exceptions
    DECLARE CONTINUE HANDLER FOR SQLEXCEPTION
        SET result_message = 'Test Passed: Primary key constraint enforced.', constraint_passed = TRUE;

    -- Start a transaction
    START TRANSACTION;

    -- Insert a record into water_quality
    INSERT INTO water_quality (id, lake_name, station_name, sample_date) VALUES (1, 'Lake Ontario', 'Station 1', '2024-05-10');

    -- Attempt to insert a duplicate primary key
    INSERT INTO water_quality (id, lake_name, station_name, sample_date) VALUES (1, 'Lake Ontario', 'Station 2', '2024-05-10');

    -- If we reach this point, the primary key constraint was not enforced
    IF NOT constraint_passed THEN
        SET result_message = 'Test Failed: Primary key constraint not enforced.';
    END IF;

    -- Rollback the transaction as changes are not needed
    ROLLBACK;

    -- Output the result message
    SELECT result_message AS result; 
END // 

DELIMITER ;


DELIMITER // 

CREATE PROCEDURE test_not_null_constraint()
BEGIN
    DECLARE result_message VARCHAR(255);
    DECLARE constraint_passed BOOLEAN DEFAULT FALSE;

    -- Declare a handler for SQL exceptions
    DECLARE CONTINUE HANDLER FOR SQLEXCEPTION
        SET result_message = 'Test Passed: NOT null constraint enforced.', constraint_passed = TRUE;

    -- Start a transaction
    START TRANSACTION;

    -- Insert a record into water_quality without station name
    INSERT INTO water_quality (lake_name, sample_date) VALUES ('Lake Ontario', '2024-05-10');

    -- If we reach this point, the primary key constraint was not enforced
    IF NOT constraint_passed THEN
        SET result_message = 'Test Failed: NOT null constraint not enforced.';
    END IF;

    -- Rollback the transaction as changes are not needed
    ROLLBACK;

    -- Output the result message
    SELECT result_message AS result; 
END // 

DELIMITER ;

DELIMITER // 

CREATE PROCEDURE test_ph_range()
BEGIN
    DECLARE result_message VARCHAR(255);
    DECLARE constraint_passed BOOLEAN DEFAULT FALSE;

    -- Declare a handler for SQL exceptions
    DECLARE CONTINUE HANDLER FOR SQLEXCEPTION
        SET result_message = 'Test Passed: ph range constraint enforced.', constraint_passed = TRUE;

    -- Start a transaction
    START TRANSACTION;

    -- Insert a record into water_quality with ph > 14
    INSERT INTO water_quality (id, lake_name, station_name, sample_date, ph) VALUES (1, 'Lake Ontario', 'Station 1', '2024-05-10', 15);

    -- If we reach this point, the primary key constraint was not enforced
    IF NOT constraint_passed THEN
        SET result_message = 'Test Failed: ph range constraint not enforced.';
    END IF;

    -- Rollback the transaction as changes are not needed
    ROLLBACK;

    -- Output the result message
    SELECT result_message AS result; 
END // 

DELIMITER ;



-- Calling procedures for testing
CALL test_primary_key_constraint();
CALL test_not_null_constraint();
CALL test_ph_range();



