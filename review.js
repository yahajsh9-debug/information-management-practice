window.databaseReview = {
  1: [
    ['Metadata vs. data', 'A grade is data. Its allowed range, type, and field description are metadata. A repository stores design metadata.'],
    ['Database vs. DBMS', 'The database holds the actual records. The DBMS enforces rules, manages storage, and answers requests from applications.'],
    ['Program–data dependence', 'When a program embeds its file layout, changing that layout can force program changes. Central data definitions reduce that coupling.'],
    ['Redundancy vs. inconsistency', 'Redundancy means extra copies exist. Inconsistency means copies disagree. Deliberately synchronized replicas are planned redundancy.'],
    ['SDLC deliverables', 'Planning starts the study. Analysis records requirements. Logical design models them. Physical design picks implementation structures. Implementation delivers the working system and training. Maintenance audits and improves it.'],
    ['External, conceptual, internal', 'External is a user-facing view. Conceptual is the whole logical model. Internal describes physical storage and access.'],
    ['Data independence', 'Physical independence protects the logical model from storage changes. Logical independence protects external views where possible when the logical model changes.'],
    ['Two-tier vs. three-tier', 'In two-tier, the client talks directly to the database. In three-tier, an application service sits between client and database.']
  ],
  2: [
    ['Type vs. instance', 'CUSTOMER is an entity type. Customer 741 is one instance. A specific person’s membership in a specific club is a relationship instance.'],
    ['Minimum vs. maximum cardinality', 'Minimum tells whether participation is optional. Maximum tells whether one or many matches are allowed. Read both directions.'],
    ['Degree vs. cardinality', 'Degree counts participating entity types. Cardinality counts how many instances can be related. An employee-to-employee link is unary even if it has many rows.'],
    ['Weak entity and partial key', 'A dependent may have a number unique only within one employee. Combine the owner key with that local identifier.'],
    ['Associative entity', 'Use it when a relationship needs its own facts. A grade belongs on the student–section enrollment.'],
    ['Composite vs. multivalued', 'Street, city, and postal code are parts of one address. Several phone numbers are multiple values of one kind.'],
    ['Derived attribute', 'Age can be calculated from date of birth and a reference date. Storing just the age makes it go stale.'],
    ['Relationship roles', 'In a unary employee relationship, names such as manager and report distinguish the two ends.']
  ],
  3: [
    ['Generalization vs. specialization', 'Generalization starts with narrower types and finds what they share. Specialization starts with a broad type and defines branches.'],
    ['Completeness', 'Total means every supertype instance has at least one subtype. Partial permits a supertype-only instance. The course diagrams use double and single lines respectively.'],
    ['Disjointness', 'Disjoint allows at most one subtype. Overlap allows more than one. The course diagrams use d and o respectively.'],
    ['Together', 'Total plus disjoint means exactly one. Partial plus disjoint means zero or one. Overlap removes the one-subtype limit.'],
    ['Discriminator', 'A single category code fits exclusive roles. Separate flags can represent overlapping roles. A partial model also needs a way to represent no role.'],
    ['Inherited relationships', 'A relationship on a supertype applies to its descendants. Place a relationship required of just one branch on that branch.'],
    ['Shared identity', 'Subtype membership adds detail to the same underlying entity. Two roles on the same person need not create two people.'],
    ['Entity cluster', 'A cluster groups related objects for a readable overview. The detailed entities, their identities, and their relationships still exist.']
  ],
  4: [
    ['Candidate key vs. superkey', 'A candidate key is unique and minimal. A superkey can contain extra columns. The chosen candidate is primary and another candidate is alternate.'],
    ['Three integrity rules', 'Domain checks allowed values. Entity integrity requires non-null primary-key parts. Referential integrity checks non-null references.'],
    ['Relationship mapping', 'Put a foreign key on the many side of 1:N. Use an associative relation for M:N. A recursive foreign key links rows in the same table.'],
    ['1NF', 'A cell holds one atomic value. Repeating columns and fields that store lists are warning signs.'],
    ['2NF', 'A non-key attribute must depend on the entire candidate key. With an enrollment key of student and course, CourseTitle depends only on course.'],
    ['3NF', 'Look for a non-key attribute determining another non-key attribute, as in EmployeeID → DepartmentID → DepartmentName.'],
    ['Anomalies', 'Insertion means you cannot record a fact by itself. Update means copies can disagree. Deletion means removing one fact accidentally removes another.'],
    ['Dependency test', 'A → B forbids two valid rows with the same A but different B. Different A values can share a B.']
  ],
  5: [
    ['SQL command categories', 'DDL defines objects, DML works with rows, DCL grants or revokes access, and transaction control ends or rolls back work.'],
    ['Schema vs. connection', 'A schema organizes objects. A connection sets which database and user the client works with. Check the active connection before running commands.'],
    ['Execute Statement vs. Run Script', 'The course uses F9 for one statement and F5 for a script in SQL Developer. The result grid and Script Output are different panels.'],
    ['DESCRIBE vs. SELECT', 'DESCRIBE shows column names, types, and nullability. SELECT requests actual data from rows.'],
    ['GET, START, and SAVE', 'In SQL*Plus, GET loads a file into the buffer, START or @ runs it, and SAVE writes the buffer to a file.'],
    ['SPOOL', 'Spooling records client output to a file. SPOOL OFF stops capture. That output is different from a database backup.'],
    ['Explain Plan vs. Autotrace', 'Explain Plan shows the optimizer’s planned operations. Autotrace can add observed execution statistics when configured.'],
    ['SQL dialects', 'Common SQL syntax transfers across products. Check Oracle-specific commands, types, and tooling before moving a script.']
  ],
  6: [
    ['DROP, TRUNCATE, DELETE', 'DROP takes away the table. TRUNCATE empties it and retains its definition. DELETE can filter rows and can be rolled back before commit.'],
    ['DEFAULT vs. NOT NULL', 'A default supplies a value for an omitted column. NOT NULL prevents a null value. A default alone does not enforce that rule.'],
    ['CHECK and NULL', 'A check such as qty >= 0 rejects false. It does not reject an unknown condition caused by NULL by itself. Add NOT NULL when needed.'],
    ['Foreign key deletion rules', 'CASCADE deletes matching children. SET NULL keeps them and clears the reference. The default can block deletion of a referenced parent.'],
    ['Column vs. table constraint', 'Use a table-level declaration for a composite key. Declare NOT NULL on the column.'],
    ['Precision and scale', 'NUMBER(6,2) uses six total digits of precision and two decimal places. VARCHAR2 declares a variable-length character limit.'],
    ['ALTER TABLE', 'ADD introduces a column, MODIFY changes its definition, RENAME COLUMN changes its name, and DROP COLUMN removes it.'],
    ['Flashback and PURGE', 'A dropped table may be restored from the recycle bin when available. PURGE skips that recovery path. Flashback to a timestamp is a different operation.']
  ],
  7: [
    ['WHERE on modifications', 'UPDATE or DELETE without a WHERE clause can affect every row. Use SELECT with the same predicate to inspect the intended rows first.'],
    ['MERGE', 'ON decides whether a source record matches. WHEN MATCHED can update it. WHEN NOT MATCHED can insert it.'],
    ['COMMIT vs. ROLLBACK', 'COMMIT keeps pending changes permanently. ROLLBACK undoes pending changes. A later rollback cannot undo prior committed work.'],
    ['SAVEPOINT', 'ROLLBACK TO a marker undoes later changes. Earlier work remains pending.'],
    ['Read consistency and locks', 'A normal Oracle read does not see another session’s uncommitted change. SELECT FOR UPDATE reserves selected rows for changes.'],
    ['WHERE vs. HAVING', 'WHERE filters individual input rows before grouping. HAVING filters groups after aggregates are calculated.'],
    ['COUNT(*) vs. COUNT(column)', 'COUNT(*) includes every qualifying row. COUNT(column) excludes rows with NULL in that column.'],
    ['Predicate precedence', 'AND binds before OR. Parentheses show exactly which conditions belong together. Use IS NULL for missing values.']
  ],
  8: [
    ['INNER vs. OUTER join', 'INNER keeps matching row pairs. A LEFT join preserves the left table even when right-side columns must be filled with NULL.'],
    ['A right-side filter on a LEFT join', 'Place a condition in ON when it limits the matches but you still want every left row. A WHERE condition can remove the null-extended rows.'],
    ['Self-join', 'Aliases distinguish the two references to one table. Join the employee’s manager ID to the manager alias’s employee ID.'],
    ['Correlated vs. noncorrelated', 'A correlated subquery refers to the outer row. A noncorrelated subquery can run independently.'],
    ['EXISTS vs. IN', 'EXISTS tests whether any row qualifies. IN checks membership. Use care with NOT IN when the subquery can return NULL.'],
    ['Set operators', 'UNION removes duplicates, UNION ALL keeps them, INTERSECT keeps common rows, and Oracle MINUS returns distinct rows only on the left.'],
    ['System vs. object privilege', 'CREATE SESSION is a system privilege. SELECT ON a specific table is an object privilege. A role groups grants.'],
    ['Delegating privileges', 'WITH ADMIN OPTION applies to a system privilege or role. WITH GRANT OPTION applies to object privileges.']
  ],
  9: [
    ['Data administration vs. database administration', 'Data administration sets policies and shared definitions. Database administration runs the DBMS and manages availability, access, and recovery.'],
    ['Authentication vs. authorization', 'Authentication establishes identity. Authorization controls what that identity can access or change.'],
    ['Backup vs. transaction log', 'Restore a backup to get a copy of the data at an earlier point. Use logs to undo or redo recorded changes.'],
    ['Before and after images', 'Use before images to undo changes. Use after images for forward recovery. A checkpoint can reduce recovery work.'],
    ['ACID', 'Atomicity is all-or-nothing. Consistency preserves rules. Isolation limits interference. Durability keeps committed work through a failure.'],
    ['Lost update vs. inconsistent read', 'A lost update overwrites another change. An inconsistent read combines values from different points in time.'],
    ['Lock granularity', 'A row lock can leave unrelated rows available. Coarser locks cover more data. Two transactions waiting on each other can deadlock.'],
    ['Mirroring vs. independent backups', 'Mirroring can keep the service available after hardware failure. An accidental delete can reach both copies, so keep independent recovery history.']
  ],
  10: [
    ['View vs. table', 'A regular view stores a query definition. The base tables hold the data. Dropping a view leaves base rows intact.'],
    ['WITH CHECK OPTION vs. WITH READ ONLY', 'CHECK OPTION keeps writes through a filtered view inside its predicate. READ ONLY prevents writes through the view.'],
    ['NEXTVAL vs. CURRVAL', 'NEXTVAL advances the sequence. CURRVAL gives the last number acquired in the same session after a NEXTVAL call.'],
    ['Sequence gaps', 'Rollbacks and discarded cached values can leave gaps. Use a key constraint to enforce uniqueness in the table.'],
    ['Index trade-off', 'An index can speed selective lookups and adds maintenance during writes. The optimizer decides whether to use it.'],
    ['Synonym', 'A synonym is an alternate name. The caller still needs the appropriate privileges on the target.'],
    ['Block sections', 'DECLARE and EXCEPTION are optional. BEGIN and END enclose the required executable section. An anonymous block is submitted without a stored name.'],
    ['DBMS_OUTPUT', 'PUT_LINE writes to an output buffer. Enable viewing of that output for the current connection.']
  ],
  11: [
    [':= vs. =', 'Use := for assignment. Use = to compare values. DEFAULT can initialize a declaration.'],
    ['CONSTANT and NOT NULL', 'Both kinds of local declarations need an initializer. CONSTANT prevents reassignment. NOT NULL forbids assigning NULL.'],
    ['Anchored types', 'table.column%TYPE copies the type, not a stored value. A prior local variable can also anchor a declaration.'],
    ['Bind vs. local variable', 'A client bind is referenced as :name and can be printed after a block. A local variable belongs to its PL/SQL scope.'],
    ['Scope and shadowing', 'A nested declaration with the same name takes precedence inside the child. A labeled parent can be addressed as label.variable.'],
    ['Explicit conversion', 'TO_DATE with a format model avoids reliance on a session’s default date format. TO_CHAR produces text. TO_NUMBER produces a number.'],
    ['Operators', 'Use ** for exponentiation and || to join strings. Multiplication binds tighter than addition. Use parentheses to make intent clear.'],
    ['NULL in expressions', 'Uninitialized variables are ordinarily NULL. Adding one to NULL still yields NULL. Initialize counters before using them.']
  ]
};
