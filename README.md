# Library-Management-system
this is a library management API Backend for the management of users and the books

# Routes and the Endpoints

## /users
GET: Get all the list of users in the system
POST: Create/Resister a new user

## /users/{id}
GET: Get a user by their ID
PUT: Updating a user by their ID
DELETE: Delating a user by their ID (Check if the user still book) && {is there any fine/penalty to be collected}

## /users/subscription-details/{id}
GET: Get a user subscription details by their ID
    >> Date of subscription
    >> Valid till ?
    >> Fine if any ?

## /books
Get: Get all the books in the system
POST: Add a new book to the system

## /books {id}
GET: Get a book by thier
PUT: Update a book by its ID
DELETE: Delete a book by its ID(check if th user still has an issue book)&& {is there any fine/penalty to be collected}

## /books/issued/withFine
GET: Get all issued books with thier fine amount


### subscription Type
    >> Basic (3 months)
    >> Standard (6 months)
    >> Permium (12 months)

> > If a user missed the reneal date, them user should be collected with$100
> > If a user missed his subscription, then user is expected to pay $100
> > If a user missed

## Commands:
npm init
npm i express
npm i nodemon --save-dev

to restore node_modules and package-lock.json --> npm i/npm install

commiting by aakansha 




My Library Management ProjectMy Library Management Project

# Library-Management-system
Library-Management-system


commiting by aakansha 

My Library Management ProjectMy Library Management Project
