window.databaseDefinitionBanks = (() => {
  // The original bank stays available for saved answers, which use option indices.
  const changes = {
    1: [
      [57, 'Systems development life cycle', 'What does SDLC stand for?', ['System Development Life Cycle', 'Software Design and Logic Control', 'Systems Data and Log Catalog', 'Standard Database Layout Cycle'], 'The System Development Life Cycle covers planning, analysis, design, implementation, and maintenance.'],
      [6, 'DBMS', 'What does DBMS stand for?', ['Database Management System', 'Data Backup and Migration Service', 'Database Modeling Standard', 'Distributed Business Monitoring System'], 'A Database Management System creates, maintains, and controls access to databases.'],
      [10, 'CASE tool', 'What does CASE stand for in CASE tools?', ['Computer-Aided Software Engineering', 'Computer-Assisted Schema Execution', 'Central Application Storage Environment', 'Client Access and Security Enforcement'], 'Computer-Aided Software Engineering tools help teams design and document systems.']
    ],
    2: [
      [4, 'Entity type', 'What does ERD stand for?', ['Entity–Relationship Diagram', 'Entity Record Definition', 'External Relation Design', 'Enterprise Requirements Dictionary'], 'An Entity–Relationship Diagram shows entity types, their attributes, and the relationships between them.'],
      [29, 'Binary relationship', 'What makes a relationship binary in an ERD?', ['Two entity types participate', 'Every instance has exactly two related records', 'The relationship has exactly two attributes', 'Both entities must have composite identifiers'], 'Degree counts participating entity types. Cardinality counts how many instances can participate.']
    ],
    3: [
      [4, 'Enhanced ER model', 'What does EERD stand for?', ['Enhanced Entity–Relationship Diagram', 'Extended Entity Record Definition', 'External Entity Reference Design', 'Enterprise Entity Requirements Dictionary'], 'An Enhanced Entity–Relationship Diagram can model supertypes, subtypes, and their membership constraints.'],
      [3, 'Subtype discriminator', 'What is a subtype discriminator?', ['An attribute used to determine subtype membership', 'A separate primary key assigned to every subtype', 'A constraint that always allows overlapping membership', 'A field storing the number of inherited attributes'], 'The subtype discriminator is defined on the supertype. A type code can indicate one subtype, while flags can indicate multiple subtypes.']
    ],
    4: [
      [41, 'First normal form', 'What is the full name of 1NF?', ['First Normal Form', 'First Named Field', 'First Normalized Foreign Key', 'First Non-null Format'], 'First Normal Form requires atomic values and no repeating groups.'],
      [36, 'Determinant', 'In a functional dependency, what is the attribute or set of attributes on the left called?', ['Determinant', 'Dependent attribute', 'Foreign key', 'Transitive dependency'], 'In A → B, A is the determinant. The same A value must always determine the same B value.']
    ],
    5: [
      [1, 'Relational database', 'What does RDBMS stand for?', ['Relational Database Management System', 'Remote Data Backup and Monitoring Service', 'Relational Data Modeling Standard', 'Record-Driven Business Management System'], 'A Relational Database Management System manages data organized into tables.'],
      [2, 'ANSI and ISO standards', 'What does ANSI stand for in references to the ANSI SQL standard?', ['American National Standards Institute', 'Association for Networked Systems Integration', 'American National Software Initiative', 'Applied Numerical Standards Institute'], 'ANSI is the American National Standards Institute. SQL also has an international ISO standard.']
    ],
    6: [
      [0, 'CREATE TABLE', 'What does DDL stand for in SQL?', ['Data Definition Language', 'Data Distribution Layer', 'Database Description Logic', 'Data Dependency List'], 'Data Definition Language changes schema objects. CREATE TABLE, ALTER TABLE, and DROP TABLE are examples.'],
      [11, 'CLOB', 'What does CLOB stand for?', ['Character Large Object', 'Column-Level Oracle Buffer', 'Compound Linked Object Block', 'Character-Length Output Block'], 'A Character Large Object stores large amounts of text.'],
      [12, 'BLOB', 'What does BLOB stand for?', ['Binary Large Object', 'Buffered Logical Object Block', 'Basic Length-Ordered Buffer', 'Binary List of Bytes'], 'A Binary Large Object stores large amounts of binary data, such as an image.']
    ],
    7: [
      [0, 'INSERT', 'What does DML stand for in SQL?', ['Data Manipulation Language', 'Database Modeling Layer', 'Data Migration Logic', 'Data Management List'], 'Data Manipulation Language works with table data. INSERT, UPDATE, DELETE, and MERGE are examples.'],
      [23, 'Read consistency', 'What does read consistency give an Oracle query?', ['A consistent view of committed data', 'Access to every pending update from other sessions', 'An exclusive lock on every row it reads', 'A guarantee that all future queries see the same values'], 'Oracle query results come from a consistent point in time. Ordinary queries do not read another session’s uncommitted changes.']
    ],
    8: [
      [49, 'Object privilege', 'What does DCL stand for in SQL?', ['Data Control Language', 'Database Connection Layer', 'Data Comparison Logic', 'Database Command List'], 'Data Control Language controls access through commands such as GRANT and REVOKE.'],
      [22, 'Correlated subquery', 'What makes a subquery correlated?', ['It refers to a value from the enclosing query', 'It returns exactly one column', 'It contains a GROUP BY clause', 'It always uses a different table from the outer query'], 'A correlated subquery takes at least one reference from its enclosing query, such as the current customer ID.']
    ],
    9: [
      [33, 'Atomicity', 'Which four properties make up ACID?', ['Atomicity, Consistency, Isolation, Durability', 'Authorization, Concurrency, Integrity, Durability', 'Atomicity, Confidentiality, Identification, Distribution', 'Availability, Consistency, Isolation, Duplication'], 'ACID names the all-or-nothing, rule-preserving, isolation, and commit-survival properties of transactions.'],
      [1, 'Database administrator', 'What does DBA stand for?', ['Database Administrator', 'Data Backup Application', 'Database Business Analyst', 'Distributed Batch Agent'], 'A Database Administrator operates the database and helps manage access, performance, backups, and recovery.']
    ],
    10: [
      [61, 'PL/SQL engine', 'What does the PL in Oracle PL/SQL stand for?', ['Procedural Language', 'Program Logic', 'Parameterized Lists', 'Persistent Layer'], 'Oracle PL/SQL is the procedural language extension to SQL. It adds blocks, variables, control flow, and exception handling.'],
      [31, 'CURRVAL', 'What does CURRVAL mean for an Oracle sequence?', ['The most recent value issued by that sequence to this session', 'The next available number across all sessions', 'The largest value configured for the sequence', 'The number of rows using values from the sequence'], 'A session must use NEXTVAL first. CURRVAL can then report the value most recently acquired by that session without advancing the sequence.']
    ],
    11: [
      [5, 'LOB', 'What does LOB stand for in PL/SQL data types?', ['Large Object', 'Local Output Buffer', 'Logical Oracle Block', 'List of Bindings'], 'Large Object types store large values. CLOB is for character data and BLOB is for binary data.'],
      [43, 'Implicit conversion', 'What does implicit conversion mean in PL/SQL?', ['Oracle automatically converts a value to a compatible type', 'A developer calls a conversion function explicitly', 'The compiler changes a table column permanently', 'A local variable is reassigned to NULL'], 'For explicit conversion, you name the conversion operation, such as TO_DATE or TO_NUMBER. Implicit conversion happens automatically when Oracle needs a compatible type.']
    ]
  };
  return Object.fromEntries(Object.entries(window.databaseBanks).map(([module, original]) => {
    const bank = [...original];
    for (const [index, oldAnswer, prompt, choices, explanation] of changes[module]) {
      const question = bank[index];
      if (question.choices[question.answer] !== oldAnswer) {
        throw new Error('Update the definition question mapping for module ' + module);
      }
      bank[index] = { module: question.module, topic: question.topic, prompt, choices, answer: 0, explanation };
    }
    return [module, bank];
  }));
})();
