# Project Hackshop for Bachelor Thesis

## Project Components

- Frontend
    - views
        - home
        - login
        - cart
        - payment
- Backend
- Database
    - 3 Tables
        - Users
            - user_id
            - username
            - password
            - groups
        - Products
            - product_id
            - name
            - description
            - price
            - reviews
        - Reviews
            - product_id
            - username
            - review
            - rating
? FTP
    - maybe list of user credentials or login data

- show amount of lines in whole project
git ls-files | grep -vE "socket.io.js|package-lock.json|pnpm-lock.yaml|public/|assets/|package.json|index.html" | xargs wc -l

## Possible Components / Vulenrabilities

    - figma blog design component 
        - content filled from database
        - with sql injection 

## Notes

### PostgreSQL
- to check, if database and tables are created successfully:
``` bash
 ➜ docker ps
 ```
    - execute psql to get into container
``` bash
 ➜ docker exec -it my_postgres_container psql -U postgres -d mydatabase
 ```

psql (16.4 (Debian 16.4-1.pgdg120+1))
Type "help" for help.


``` bash
mydatabase=# \dt
```
          List of relations
 Schema |   Name   | Type  |  Owner
--------+----------+-------+----------
 public | products | table | postgres
 public | reviews  | table | postgres
 public | users    | table | postgres
(3 rows)

``` bash
mydatabase=# \d Users
``` 
                                       Table "public.users"
  Column  |          Type          | Collation | Nullable |                Default
----------+------------------------+-----------+----------+----------------------------------------
 user_id  | integer                |           | not null | nextval('users_user_id_seq'::regclass)
 username | character varying(50)  |           | not null |
 password | character varying(100) |           | not null |
 groups   | character varying(50)  |           |          |
Indexes:
    "users_pkey" PRIMARY KEY, btree (user_id)
    "users_username_key" UNIQUE CONSTRAINT, btree (username)
Referenced by:
    TABLE "reviews" CONSTRAINT "reviews_username_fkey" FOREIGN KEY (username) REFERENCES users(username)

- to check contents of Tables: 
``` bash
SELECT * FROM Users;
```

### SQL Injection on Login
Funktioniert mit aktuellem code nicht mehr! is jetz voll sicher
<!-- paste following SQL-query into the 
- username field:
``` sql
admin' --
```
-> the ' -- part of the sql injection should ignore the rest of the input so a password is not needed anymore
- (optional) password field:
``` sql
' OR '1'='1
``` -->

to hack authtentification with jwt base64 encryption execute in browser console (for { username: 'admin', group: 'admin_group' }):

``` javascript
localStorage.setItem('token','eyJhbGciOiJIUzI1NiJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiZ3JvdXAiOiJhZG1pbl9ncm91cCJ9.iDlyFT1r1ov942aYRi5uoMAfW1EkSOwN7h_0sgpVKwk');
window.location.reload();
```


### Cart
i chose to save the "saved to cart" items in the localStorage to make it less secure. Those are attacks, this approach would be vulnerable:
Security Vulnerabilities

1. Lack of Input Validation:

    Issue: The server does not validate or sanitize inputs. An attacker can exploit this by sending malicious data.
    Attack: SQL Injection (if the cart data were stored in a database) or Cross-Site Scripting (XSS) if inputs are used in a web context.

2. Insecure Data Storage:

    Issue: Cart data is stored in memory on the server. This data will be lost when the server restarts and is not secure.
    Attack: Data Tampering - An attacker could modify the cart data by sending unauthorized requests to the API.

3. Lack of Authentication and Authorization:

    Issue: The API endpoint does not require authentication. Any user can access and modify the cart.
    Attack: Unauthorized Access - An attacker could add or modify cart items for any user.

4. No Rate Limiting:

    Issue: There is no rate limiting on the API endpoint.
    Attack: Denial of Service (DoS) - An attacker could flood the API with requests to overwhelm the server.

5. No HTTPS:

    Issue: Data is transmitted in plaintext over HTTP.
    Attack: Man-in-the-Middle (MitM) - An attacker could intercept and modify data in transit.

