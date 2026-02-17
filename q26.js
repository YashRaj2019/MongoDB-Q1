// user management
// use admin

db.createUser({
    user: "admin",
    pwd: "admin123",
    roles: [
        {
            role: "userAdminAnyDatabase",
            db: "admin"
        }
    ]
})

// mongosh -u admin -p admin123 --authenticationDatabase admin


db.createUser({
    user: "user5",
    pwd: "user5",
    roles: [
        {
            role: "read",
            db: "mydb"
        }
    ]
})

// mongosh --username user1  --authenticationDatabase lpu26a

// mongodb://localhost:27017/


// .....................------------------

//user management
//use admin
db.createUser({
  user: "admin",
  pwd: "admin",
  roles: [{ role: "root", db: "admin" }],
});


db.createUser({
  user: "user2",
  pwd: "user2",
  roles: [{ role: "read", db: "lpu26a" }],
});

//connection string
//mongosh "mongodb://user1:user1@localhost:27017/lpu26a"