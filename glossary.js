window.databaseGlossary = Object.fromEntries(Object.entries({
  1: `
Application program::Software that applies business rules and uses the database to perform a task.
Business analyst::Works with users and stakeholders to clarify business requirements.
CASE — Computer-Aided Software Engineering::Tools for creating models, organizing design information, and maintaining system documentation.
Centralized repository::A common place to keep definitions and other metadata used by the development team.
Conceptual schema::The integrated description of the data and relationships for the organization as a whole.
Data::Recorded facts, such as the individual temperature readings behind a summary.
Data inconsistency::Different copies of the same fact disagree.
Data integration::Combines data from multiple sources using agreed meanings and identifiers.
Data model::A representation of the data, relationships, and rules a system needs.
Data redundancy::The same fact is stored more than once. Planned redundancy serves a purpose and is controlled.
Data warehouse::An integrated store of historical data for reports and analysis.
Database::An organized collection of related data.
DBA — Database Administrator::Operates the database and manages responsibilities such as backup, performance, and access.
DBMS — Database Management System::Software that creates, maintains, and controls access to databases.
End user::Uses the application or database in regular work.
Enterprise database::A database supporting multiple functions or departments across an organization.
External schema::A view of data tailored to a user or group.
File processing system::Applications read separate files and often maintain their own definitions of those files.
Hierarchical database::A database model that organizes records as a tree.
Information::Data organized or interpreted for a purpose, such as a report explaining a pattern.
Internal schema::Describes storage structures and access paths.
Logical data independence::The ability to change the conceptual design while preserving relevant external views.
Metadata::Data about the data, such as column names, types, sizes, and allowable values.
Multitier architecture::Separates an application into client, business-service, and data responsibilities.
Network database::A record-link model that can represent multiple owner–member relationships.
Object-oriented database::A database that stores persistent objects with identity and complex structure.
Operational database::Supports ongoing transactions such as orders, enrollments, or bookings.
Personal database::A database used and managed primarily by one person.
Physical data independence::The ability to change physical storage without changing the logical model or the queries that depend on it.
Program–data dependence::Applications depend on file layouts that are embedded in their own code.
Program–data independence::The DBMS manages data definitions so applications rely less on the storage format.
Project::A temporary set of coordinated activities with a defined objective.
Prototype::An early working example used to test ideas and gather feedback.
Relational database::Organizes data in relations, usually viewed as tables.
SDLC — System Development Life Cycle::The development process from planning and analysis through design, implementation, and maintenance. It is also called the Systems Development Life Cycle.
SDLC analysis::Identifies and structures the requirements for the new system.
SDLC implementation::Builds, tests, installs, documents, and rolls out the system, with user training.
SDLC logical design::Models data, rules, and processes without choosing storage details.
SDLC maintenance::Monitors, repairs, and improves the deployed system.
SDLC physical design::Specifies the technology and physical structures required to implement the logical design.
SDLC planning::Defines the problem and whether to investigate the proposed system.
Structured and unstructured data::Structured data follows a defined schema. Unstructured content, such as an audio interview, lacks a fixed field structure for its content.
Systems analyst::Studies how information, processes, and system functions fit together.
Three-schema architecture::Separates external user views, the conceptual model, and internal storage.
Three-tier architecture::A client calls an application service that communicates with the database server.
Two-tier architecture::A client application connects directly to a database server.
User interface::The forms, displays, and controls people use to work with the system.
Workgroup database::A shared database supporting one team or department.
`,
  2: `
Associative entity::An entity representing a relationship and its own facts, such as an enrollment and its grade.
Atomic business rule::Expresses a single requirement so that it can be understood and checked on its own.
Attribute::A property of an entity or relationship, such as an order date.
Binary relationship::A relationship involving two entity types.
Business rule::A statement that defines or constrains something the organization does.
Cardinality constraint::A minimum or maximum on the number of related instances.
Composite attribute::An attribute with meaningful parts, such as Street, City, and Postcode within an address.
Composite identifier::An identifier made from two or more attributes.
Conceptual data model::Describes the organization’s data and relationships before choosing tables or implementation technology.
Crow’s foot::Marks the many end of a relationship in common ER notation.
Declarative rule::States what must be true without prescribing how a program enforces it.
Degree of a relationship::The number of entity types that participate, such as one, two, or three.
Derived attribute::A value calculated from other information, such as Age from Date of Birth.
Entity::A person, place, object, event, or concept about which the organization keeps data.
Entity instance::One particular occurrence of an entity type.
Entity type::A category of comparable instances, such as CUSTOMER.
ERD — Entity–Relationship Diagram::Shows entity types, their attributes, and the relationships between them.
Fact::An association stated between business terms.
Identifying relationship::Connects a weak entity to the owner whose key helps identify it.
Identifier::An attribute or combination that uniquely identifies an instance.
Mandatory participation::The minimum cardinality is at least one.
Many-to-many relationship::Both entity types may have multiple matching instances on the other side.
Maximum cardinality::The greatest number of related instances allowed.
Minimum cardinality::The fewest related instances required.
Multivalued attribute::An attribute that may have several values for one instance, such as phone numbers.
One-to-many relationship::An instance on one side may have several matches. Each instance on the many side has at most one match on the one side.
One-to-one relationship::Each instance has at most one match on the opposite side.
Optional attribute::An attribute that may have no value for an instance.
Optional participation::The minimum cardinality is zero.
Partial identifier::Distinguishes weak-entity instances only within the same owner.
Relationship attribute::A fact about the pairing or event, such as the date an employee joined a particular project.
Relationship instance::One actual association between particular entity instances.
Relationship type::The rule or named association modeled between entity types.
Required attribute::An attribute that needs a value for every applicable instance.
Role name::Tells how an entity participates in a relationship. Manager and Report distinguish the ends of a unary relationship.
Simple attribute::An attribute treated as a single value with no modeled components.
Simple identifier::A unique identifier made from one attribute.
Stable identifier::An identifier expected to stay the same as ordinary facts about the instance change.
Strong entity::Has its own identifier and can be identified without an owner entity.
Term::A word or phrase with a defined business meaning.
Ternary relationship::A relationship whose fact depends on three participating entity types.
Unary or recursive relationship::A relationship between instances of the same entity type.
Weak entity::Depends on an owner entity for identification and, in the model, for existence.
`,
  3: `
Ancestor type::A supertype higher in the hierarchy from which a lower subtype can inherit.
Completeness constraint::Determines whether every supertype instance needs a subtype.
Disjoint rule (d)::Permits an instance to belong to at most one of the subtypes in the split.
Disjointness constraint::Determines whether a supertype instance may belong to multiple subtypes at once.
Double line::In the course notation, the connection from a supertype to a total specialization.
EER — Enhanced Entity–Relationship Model::Extends the basic ER model with mechanisms such as subtype relationships and inheritance.
EERD — Enhanced Entity–Relationship Diagram::The diagram used to show those enhanced modeling constructs.
Entity cluster::A high-level grouping of related entities and relationships. Its detail can be expanded.
Generalization::A bottom-up process that finds a common supertype from more specialized entities.
Inherited attribute::A property defined at a supertype and available to its subtypes.
Inherited identifier::The common identity kept when the same instance appears in a subtype.
Inherited relationship::A relationship defined on a supertype that applies to its subtypes as well.
Multiple membership flags::A way to encode overlapping subtypes, using one flag for each subtype.
Overlap rule (o)::Permits the same supertype instance to belong to multiple subtypes.
Partial specialization::A supertype instance may belong to none of the named subtypes.
Shared attribute::An attribute that applies to all branches and is usually placed on their lowest suitable common supertype.
Single line::In the course notation, the connection from a supertype to a partial specialization.
Single type code::A discriminator design suitable when categories are mutually exclusive.
Specialization::A top-down process that defines narrower types from a broader type.
Subtype::A specialized subset of a supertype’s instances.
Subtype attribute::An attribute that applies to just one subtype, such as a license class for drivers.
Subtype discriminator::A supertype attribute or combination of values that identifies the applicable subtype memberships.
Subtype membership::The fact that an instance belongs to one or more of the named specialized groups.
Supertype::The broader type that defines common identity, properties, and sometimes relationships.
Supertype/subtype hierarchy::A multilevel structure in which a subtype can itself be the supertype of narrower branches.
Total specialization::Every supertype instance must belong to at least one named subtype.
Total and disjoint::Exactly one named subtype is required.
Total and overlapping::At least one named subtype is required, and multiple memberships are permitted.
Partial and disjoint::One named subtype or no subtype is permitted.
Partial and overlapping::Multiple memberships are permitted and no subtype membership is required.
`,
  4: `
1NF — First Normal Form::Each field holds one atomic value. There are no repeating groups.
2NF — Second Normal Form::The relation is in 1NF and non-key attributes depend on the whole key.
3NF — Third Normal Form::The relation is in 2NF and non-key facts do not depend transitively on the key through another non-key attribute.
Alternate key::A candidate key not selected as the primary key.
Atomic value::One value considered indivisible for the purpose of the model.
Attribute::A named column in a relation.
Bridge or junction relation::A relation that implements a many-to-many relationship using references to both participants.
Candidate key::A minimal set of attributes that uniquely identifies a row.
Cardinality of a relation::Its number of rows. ER relationship cardinality is a separate use of the term.
CASCADE::A referential action that removes matching child rows when their parent is deleted.
Composite key::A key with more than one attribute.
Decomposition::Splits a relation into smaller relations to remove redundancy and preserve the facts.
Degree of a relation::Its number of attributes or columns.
Deletion anomaly::Deleting one fact accidentally removes the only copy of another fact.
Determinant::The attribute or set of attributes on the left of a functional dependency.
Domain::The allowed values for an attribute.
Domain integrity::Requires stored values to meet the type, range, and other domain rules for the attribute.
Entity integrity::Every part of a primary key must be non-null.
Foreign key::An attribute or combination that refers to an eligible key in the same or another relation.
Full functional dependency::The dependent fact requires the entire determinant and cannot be determined by a proper subset.
Functional dependency (FD)::A → B means any two valid rows with the same A must have the same B.
Insertion anomaly::A fact cannot be entered by itself without an unrelated fact or unnecessary placeholder data.
Logical database design::Transforms the conceptual model into relations, keys, and constraints.
Lossless join::A decomposition can be joined back to recover the original facts without generating false extra rows.
Non-key attribute::In the module’s examples, a field outside the selected key.
Normalization::Uses dependencies to design relations with manageable redundancy and fewer modification anomalies.
Partial dependency::A non-key fact depends on only part of a composite key.
Primary key::The candidate key chosen as the main row identifier.
Recursive foreign key::A reference to another row of the same relation.
Referential integrity::A non-null foreign-key value must match a valid referenced key.
Relation::A named set of tuples with a fixed set of named attributes.
Relational schema::The table names, columns, keys, and constraints defining a relational database.
RESTRICT::Rejects a parent deletion when matching child rows remain.
SET NULL::Keeps the child rows but clears their nullable foreign-key value when the parent is deleted.
Superkey::Any set of attributes that uniquely identifies a row, including sets with unnecessary attributes.
Surrogate key::An assigned identifier with no business meaning of its own.
Transitive dependency::A key determines one non-key attribute, which in turn determines another non-key attribute.
Tuple::A row or record of a relation.
Update anomaly::Repeated copies of a fact can become inconsistent if only some are updated.
Weak-entity mapping::Use a separate relation with the owner key and weak entity’s partial key.
`,
  5: `
ANSI — American National Standards Institute::The US standards body referenced in the history of SQL standardization.
Autotrace::Shows information such as execution plans and statistics for statements, when privileges and tooling support it.
Catalog::A collection of schema descriptions in the module’s SQL environment model.
Connection::The client’s session with a particular database and account.
Connections Navigator::SQL Developer pane for browsing connected schemas and their objects.
DCL — Data Control Language::Changes access privileges, as with GRANT and REVOKE.
DDL — Data Definition Language::Creates or changes schema objects.
Declarative language::Describes the requested result while leaving access methods to the database.
DESCRIBE (DESC)::Shows a table or view’s column names, types, and nullability without retrieving its rows.
DML — Data Manipulation Language::Works with table data. INSERT, UPDATE, and DELETE are common examples.
EDIT::Opens the SQL buffer or a command file in an editor from SQL*Plus.
Executable script::A file with a sequence of statements that a client can run together.
Execute Statement (F9)::In the course’s SQL Developer setup, runs the selected statement or the statement at the caret.
EXIT::Leaves the SQL*Plus session.
Explain Plan::Shows how the optimizer plans to access and combine data.
GET::Loads a command file into the SQL*Plus buffer without running it.
ISO — International Organization for Standardization::Publishes international SQL standards.
LIST::Shows the statements currently in the SQL*Plus buffer.
Oracle SQL Developer::Graphical Oracle client for connections, worksheets, results, and database objects.
Portability::How readily SQL or an application can be moved to another database product.
Query Result::The SQL Developer grid showing rows returned by a statement.
RDBMS — Relational Database Management System::A DBMS that manages data in relations or tables.
Run Script (F5)::In the course’s SQL Developer setup, runs multiple statements and displays script output.
SAVE::Writes the current SQL*Plus buffer to a file.
Schema::A named collection of database objects.
Script Output::The SQL Developer pane showing messages and output from Run Script.
SELECT::Retrieves values or rows. Its SELECT list describes the output and FROM names the source.
Snippets::Reusable fragments or examples of SQL syntax.
SPOOL and SPOOL OFF::Starts and stops recording SQL*Plus output to a file.
SQL — Structured Query Language::The standard language for working with relational databases.
SQL buffer::The most recent statement or block kept by SQL*Plus.
SQL dialect::A vendor’s implementation of SQL, including its own extensions.
SQL formatting::Changes whitespace and layout to make a statement easier to read.
SQL History::Shows previously executed SQL statements in the worksheet client.
SQL Worksheet::Editor for entering and executing statements in a selected connection.
SQL*Plus::Oracle’s command-line SQL client.
START and @::Run a saved script from SQL*Plus.
Statement terminator::A semicolon usually ends a SQL statement in a script. A slash on its own line can execute the current SQL*Plus buffer.
TCL — Transaction Control Language::Commands such as COMMIT, ROLLBACK, and SAVEPOINT that manage transactions.
Vendor extension::A feature outside the common SQL standard that may need adapting on another RDBMS.
`,
  6: `
ALTER TABLE::Changes the structure or settings of an existing table.
ALTER TABLE ADD::Adds a column or constraint to an existing table.
ALTER TABLE DROP COLUMN::Removes a column and its stored values.
ALTER TABLE DROP CONSTRAINT::Removes a named constraint without removing its columns.
ALTER TABLE MODIFY::Changes a column definition, for example its length.
ALTER TABLE RENAME COLUMN::Renames a column in place.
BLOB — Binary Large Object::Stores large binary data such as image or audio bytes.
CHAR::A fixed-length character type that uses blank padding.
CHECK constraint::Rejects a row if the condition is false. A null that makes it unknown needs a separate NOT NULL check if null is forbidden.
CLOB — Character Large Object::Stores large amounts of text.
Column-level constraint::Declared with one column. NOT NULL is declared at this level.
COMMENT ON TABLE / COLUMN::Records a description in the data dictionary.
Constraint::A rule the database enforces on stored data.
CONSTRAINT clause::Provides a name for a constraint. Oracle can generate a name when one is omitted.
CREATE TABLE::Defines a new table, its columns, and optional constraints.
Data dictionary::Database metadata. USER_CONSTRAINTS describes constraints on objects owned by the current user.
DATE::Oracle’s date and time type with precision down to seconds.
DDL — Data Definition Language::Commands that define or change schema objects, including CREATE, ALTER, DROP, and TRUNCATE.
DEFAULT::Supplies a value when a column is omitted from an insert. A separate constraint controls whether NULL is allowed.
DROP TABLE::Removes the table definition and its rows. A dropped table may be recoverable if it remains in the recycle bin.
FLASHBACK TABLE::Can restore an eligible table to an earlier point or recover a dropped table when the necessary data is available.
Foreign key::Requires each non-null reference to match the referenced key.
Identifier::A database object name. Ordinary unquoted Oracle identifiers cannot start with a digit or be reserved words.
NOT NULL::Requires a value.
NUMBER(p,s)::Declares decimal precision p and scale s. NUMBER(6,2) allows six digits of precision and two decimal places.
ON DELETE CASCADE::Removes dependent rows when their referenced parent row is deleted.
ON DELETE SET NULL::Keeps dependent rows and clears their nullable foreign-key value.
Oracle recycle bin::Can retain dropped objects for recovery until they are purged or space is reclaimed.
Precision::The number of significant digits specified for a NUMBER value.
Primary key::Uniquely identifies each row and forbids nulls in all key columns.
PURGE::In DROP TABLE, bypasses the recycle bin.
READ ONLY / READ WRITE::Changes whether ordinary writes to an existing table are allowed.
REFERENCES::Names the target table and key columns in a foreign-key definition.
RENAME::Changes the name of an existing object.
Scale::In common nonnegative NUMBER(p,s) definitions, the number of places to the right of the decimal point.
SCN — System Change Number::Oracle’s logical ordering marker for database changes. One option for specifying a Flashback target.
Table-level constraint::Declared after the column list and can cover multiple columns, as with a composite primary key.
TIMESTAMP::Stores date and time with fractional seconds.
TRUNCATE TABLE::Removes all rows while retaining the table definition. An ordinary Oracle ROLLBACK does not undo it.
UNIQUE::Disallows repeated non-null values in a single-column unique constraint while allowing nulls if the column permits them.
VARCHAR2::A variable-length character type with a declared maximum size.
`,
  7: `
Aggregate function::Computes one result for a group or for the full qualifying result, such as SUM or COUNT.
Alias (AS)::A name used for a result column or a table reference within a query.
AND::Requires both conditions to be true.
AVG::Computes the mean of the non-null input values.
BETWEEN::Tests an inclusive range.
COMMIT::Makes the current transaction’s changes permanent and ends the transaction.
COUNT(*)::Counts all qualifying rows, including rows with null values.
COUNT(column)::Counts qualifying rows where the named expression is non-null.
DELETE::Removes existing rows. WHERE restricts which rows are removed.
DISTINCT::Eliminates duplicate rows from the projected query result.
DML — Data Manipulation Language::Commands for working with table data, including INSERT, UPDATE, DELETE, and MERGE.
FROM::Identifies the source tables or other row sources.
GROUP BY::Forms groups for aggregate calculations.
HAVING::Filters groups after aggregation.
IN::Checks whether a value occurs in a list or subquery result.
INSERT::Adds rows to a table from VALUES or a query.
IS NULL / IS NOT NULL::Tests whether a value is missing or present. Use these rather than equality to NULL.
LIKE::Matches a text pattern. % matches zero or more characters and _ matches exactly one.
MAX / MIN::Return the greatest or smallest non-null value in a group.
MERGE::Uses a source and match condition to apply matched or not-matched actions, often updates and inserts.
NOT::Negates a condition.
ON in MERGE::Determines whether a source row matches a target row.
OR::Succeeds when at least one condition is true.
ORDER BY::Defines the result order. ASC sorts ascending and DESC descending.
Predicate precedence::NOT binds before AND, which binds before OR. Parentheses can make the intended grouping explicit.
Projection::Chooses the columns or expressions returned by a query.
Read consistency::An Oracle query sees a consistent point-in-time view, excluding uncommitted work by other users.
ROLLBACK::Undoes the current transaction’s uncommitted work.
ROLLBACK TO SAVEPOINT::Undoes work after a named savepoint and leaves earlier work pending.
SAVEPOINT::A named marker within the current transaction.
Selection::Chooses which rows qualify, commonly through WHERE.
SELECT FOR UPDATE::Selects and locks qualifying rows for later changes in the current transaction.
SET in UPDATE::Specifies which columns to change and their new expressions.
Substitution variable (&name)::Client-side placeholder replaced with text before the statement runs.
SUM::Adds the non-null input values.
TCL — Transaction Control Language::COMMIT, ROLLBACK, and related commands for controlling transaction boundaries.
Transaction::A unit of work committed or rolled back together.
UPDATE::Changes existing row values. Without WHERE, it can affect the whole table.
VALUES::Lists values for an inserted row in the order of the target columns.
WHEN MATCHED / WHEN NOT MATCHED::MERGE branches for rows that do or do not match its ON condition.
WHERE::Filters individual rows before grouping or restricts the rows a DML statement changes.
`,
  8: `
ALTER USER::Changes an existing Oracle account setting.
Correlated subquery::Refers to a value from an enclosing query.
CREATE ROLE::Creates a named group that can hold permissions.
CREATE USER::Defines an Oracle database account.
CROSS JOIN::Pairs every row on the first side with every row on the second.
DCL — Data Control Language::Commands for granting and revoking privileges.
Derived table or inline view::A subquery in FROM used as a source of rows.
Equijoin::Joins rows using equality between key expressions.
EXISTS / NOT EXISTS::Tests whether the subquery returns any row, or no rows, respectively.
FULL OUTER JOIN::Returns matches and preserves unmatched rows from both sides.
GRANT::Gives an object privilege, system privilege, or role to a recipient.
IN / NOT IN::Tests list membership or its negation. A null in a NOT IN subquery can make a nonmatching comparison unknown.
INNER JOIN::Keeps only matching row pairs.
INTERSECT::Returns distinct projected rows present in both query results.
Join condition (ON)::Determines which rows from the inputs match.
LEFT OUTER JOIN::Keeps all left-side rows, using nulls in right-side columns when no match exists.
MINUS::Oracle’s set difference. Returns distinct projected rows that occur on the left and not on the right.
Noncorrelated subquery::Can be evaluated without using a value from the enclosing query.
Object privilege::Permission on a particular object, such as SELECT on ORDERS.
Optimizer statistics::Information about data distribution and sizes used to estimate query costs.
Outer join::A join that retains some unmatched rows, using nulls for the side without a match.
Privilege::Permission to perform an operation.
Qualified column name::Uses the table or alias before the column to make its source explicit.
REVOKE::Removes a previously granted privilege or role. Other independent grants may still apply.
RIGHT OUTER JOIN::Keeps all right-side rows, using nulls in left-side columns when no match exists.
Role::A reusable collection of permissions granted to users or other roles.
ROLE_SYS_PRIVS::Oracle data dictionary view describing system privileges granted to roles.
Scalar subquery::Produces a single-column value. Zero rows mean null and more than one row is an error where a scalar is required.
Self-join::Joins two references to the same table. Distinct aliases clarify the roles.
Set operator::Combines compatible query outputs. Corresponding result columns are matched by position.
Subquery::A query nested inside another statement.
System privilege::Permission to perform a type of database action, such as CREATE SESSION.
Table alias::A short name that identifies a specific table reference within a statement.
UNION::Combines results and eliminates duplicate rows.
UNION ALL::Combines results and keeps duplicates.
WITH ADMIN OPTION::Lets the recipient grant the specified system privilege or role to others.
WITH GRANT OPTION::Lets the recipient grant the object privilege to other users.
`,
  9: `
ACID — Atomicity, Consistency, Isolation, Durability::Four properties that describe dependable database transaction behavior.
After image::The value after a change. Forward recovery can reapply it.
Atomicity::All operations in a transaction succeed together or are undone together.
Audit trail::A trace of events and changes, including when they happened and by which account.
Authentication::Verifies the user’s identity.
Authorization::Determines what an identified user may do.
Availability::The ability for authorized users to access the database when needed.
Backup::An independent copy retained for recovery.
Backward recovery::Undoes changes, commonly using before images.
Before image::The old value before a change. Recovery can use it to undo the change.
Change control::A process for reviewing, approving, testing, and documenting operational changes.
Checkpoint::A recorded recovery point that can reduce the work needed after a failure.
Concurrency::Multiple transactions running during the same period.
Consistency::A committed transaction preserves the database’s rules and constraints.
Data administration::Organization-wide management of data policies, definitions, and standards.
Data administrator::Person responsible for organization-wide data planning, policies, and standards.
Data stewardship::Responsibility for the definition, quality, and appropriate use of a specific data area.
DBA — Database Administrator::Operates the DBMS and manages availability, recovery, security, and performance.
Deadlock::Transactions wait for one another in a cycle so none can continue.
Dirty read::Reads a change that another transaction has not committed.
Disk mirroring::Maintains a synchronized copy on another disk to handle hardware failure.
Durability::Committed work survives a later failure.
Encryption::Uses a key to make data unintelligible to someone without authorized access to the key.
Exclusive lock::Prevents conflicting operations while the holder changes protected data.
Failover::Moving service to a standby component or system when the active one fails.
Forward recovery or roll-forward::Restores a starting point and reapplies recorded changes to recover a later state.
Granularity of lock::The amount of data protected by each lock, such as a row, page, or table.
Inconsistent read::Combines values from different points in time, giving a misleading view of related data.
Integrity control::Keeps stored data within rules such as constraints on allowed values or relationships.
Isolation::Controls how concurrent transactions can affect and observe one another.
Journalizing::Recording changes in a transaction log for recovery or traceability.
Least privilege::Give accounts only the access they need for their tasks.
Lock::Controls which concurrent operations can access or modify a resource.
Lost update::One write unintentionally overwrites another transaction’s change.
Nonrepeatable read::Re-reading an existing row yields a different committed value during a transaction.
Open-source DBMS::Offers source code under an open-source license. Support and documentation vary by project.
Phantom read::A repeated condition returns a different set of rows after another transaction commits a matching change.
Point-in-time recovery::Restores the database to a specific recoverable time, often using a backup and logs.
Recovery::Reconstructs a correct usable database after loss or failure.
Restore::Reads database data back from a backup copy.
Retention policy::Specifies how long data, backups, or logs are kept.
Separation of duties::Divides sensitive work across people, such as request and approval.
Serializability::Concurrent execution has the same effect as some serial ordering.
Shared lock::In the basic lock model, allows compatible readers while excluding a conflicting update lock.
Subschema or view::Exposes an approved subset of data to a user or group.
Transaction log::Records changes and transaction events needed for undo and redo.
`,
  10: `
ALTER SEQUENCE::Changes supported options such as the sequence increment, cache, or limit.
Anonymous block::A PL/SQL block submitted directly, with no stored program name.
BEGIN / END::Delimit the executable body of a PL/SQL block.
CACHE / NOCACHE::Choose whether sequence values are preallocated for faster retrieval.
Complex view::A view that can include joins, groups, distinct values, or aggregate expressions.
CREATE INDEX::Creates a lookup structure over one or more table columns.
CREATE OR REPLACE VIEW::Defines a view or replaces its query definition.
CREATE SEQUENCE::Creates a number generator separate from a table.
CREATE SYNONYM::Creates an alternate name that points to another database object.
CREATE VIEW::Defines a named query over database row sources.
CURRVAL::The most recent value obtained from a sequence in the current session, after a NEXTVAL call.
CYCLE / NOCYCLE::Control whether a sequence starts again at its boundary or stops issuing values there.
DBMS_OUTPUT.PUT_LINE::Writes a line to the client-readable PL/SQL output buffer.
DECLARE::Optional section of an anonymous PL/SQL block for declarations.
DROP INDEX::Removes an index. An ordinary standalone index does not own the table rows.
DROP SEQUENCE::Removes the generator without deleting previously assigned values from table rows.
DROP SYNONYM::Removes the alternate name without dropping its target.
DROP VIEW::Removes the stored view definition without deleting its source data.
EXCEPTION::Optional section containing handlers for exceptions raised during the block.
Function::A named PL/SQL program unit that returns a value.
INCREMENT BY::The step between successive sequence values.
Index::An access structure that may speed lookups and adds maintenance during writes.
MAXVALUE / MINVALUE::The sequence’s upper and lower bounds.
NEXTVAL::Advances a sequence and returns the next value.
PL/SQL — Procedural Language extensions to SQL::Oracle’s procedural extension to Structured Query Language, with blocks, variables, control flow, and exception handling.
PL/SQL engine::Runs procedural statements and hands SQL statements to the SQL engine.
Private synonym::A synonym in a schema. It does not itself grant access to its target.
Procedure::A named PL/SQL program unit used to perform an action.
Public synonym::A database-wide alternate name. It still does not grant privileges on the underlying object.
Pseudocolumn::A special value accessible in SQL, such as a sequence’s NEXTVAL or CURRVAL.
Sequence::A database object that generates numbers. Rollbacks, caching, and other activity can leave gaps.
Simple view::A view typically based on one table and without grouping. Some DML may be supported by the underlying shape and rules.
SQL engine::Executes SQL statements, including those issued inside PL/SQL.
START WITH::The initial number returned by a sequence’s first NEXTVAL.
Synonym::An alternate name for an object rather than a separate copy of its data.
View::A named query that presents data from its underlying row sources.
WITH CHECK OPTION::Keeps changes made through a filtered view within its selection condition.
WITH READ ONLY::Disallows DML through the view.
`,
  11: `
:name (bind reference)::References a host or client bind inside a PL/SQL block.
:= (assignment)::Assigns a value. A single = is used for an equality comparison.
** (exponentiation)::Raises a value to a power.
|| (concatenation)::Joins strings without automatically adding spaces.
%TYPE::Uses a column’s or previously declared variable’s type. It does not fetch a data value.
Arithmetic operators::Operators such as addition, subtraction, multiplication, division, and exponentiation. Use parentheses to make precedence explicit.
Bind variable::A value supplied or held by the client environment and accessible to the block.
BINARY_INTEGER / PLS_INTEGER::PL/SQL signed integer types in the Oracle context of the module.
BLOB — Binary Large Object::A large binary value, such as image or sound data.
BOOLEAN::A PL/SQL logical value of TRUE, FALSE, or NULL.
CHAR / VARCHAR2::Fixed-length and variable-length character types, respectively.
CLOB — Character Large Object::Large character data in the database character set.
Composite variable::A variable with multiple components, such as a record or collection.
CONSTANT::A named value that must be initialized and cannot be reassigned.
DATE / TIMESTAMP::Oracle date and time types. TIMESTAMP can preserve fractional seconds.
DEFAULT::Can supply a variable’s initial value.
Delimiter::Punctuation separating or grouping lexical elements of code.
Explicit conversion::A conversion the programmer names, such as TO_DATE with a format model.
Identifier::A name for a variable or another program element.
Implicit conversion::Oracle converts a value automatically to fit an operation or assignment.
Initialization::Giving a variable its starting value. An ordinary uninitialized variable begins as NULL.
Label (<<name>>)::Names a block. An outer label can qualify a variable hidden by an inner declaration.
LENGTH::Returns the number of characters in a string.
Lexical unit::A building block of source code, such as a literal, identifier, reserved word, or delimiter.
Literal::A value written directly in code, such as 10, 'Ready', or DATE '2025-02-12'.
LOB — Large Object::The type family for large text or binary values.
Local variable::A variable declared in a block whose scope is limited to that block and applicable descendants.
Logical operators::AND, OR, and NOT combine or negate Boolean conditions. NULL can represent an unknown result.
MOD::Returns the remainder of division.
NCLOB — National Character Large Object::Large text in the national character set.
Nested block::A PL/SQL block within another block’s executable section.
NOT NULL::Prevents a variable from holding NULL and requires an initial value on declaration.
NULL::An unknown or missing value. Arithmetic such as NULL + 1 still produces NULL.
PRINT::SQL*Plus-style command that shows a client bind variable’s current value.
Qualified name::A name prefixed by its block label, such as outer_block.total.
Reserved word::A language keyword whose normal meaning is defined by the language.
ROUND::Rounds a number to a specified precision.
Scalar variable::A variable that holds one value, rather than a record or a collection.
Scope::The portion of code where a declaration can be referenced. An outer declaration may be in scope but hidden.
Shadowing::A child declaration with the same name takes precedence over an outer declaration for unqualified references.
Single-line and block comments::Two hyphens comment out the rest of the line. Slash-star and star-slash enclose a block comment.
Single quotes and apostrophes::Use single quotes to enclose ordinary text. Double an apostrophe inside the string, such as 'O''Neil'.
SUBSTR::Returns a substring given its starting position and length.
Substitution variable (&name)::The client replaces it with text before SQL or PL/SQL runs.
TO_CHAR / TO_DATE / TO_NUMBER::Explicitly convert to text, a date, or a number, respectively.
UPPER::Converts letters in a string to uppercase.
VARIABLE::SQL*Plus-style command for declaring a client bind variable.
Visibility::A declaration can be referred to without an explicit qualifier at the current point in code.
`
}).map(([module, rows]) => [module, rows.trim().split('\n').map(row => row.split('::'))]));
