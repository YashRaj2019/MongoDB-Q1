//create folder Mongo_Replica
// create 3 folders inside Mongo_Replica named as USA,UK,INDA

// mongod --replSet rs1 --dbpath F:\Mongo_Replica\USA --port 27018
// mongod --replSet rs1 --dbpath F:\Mongo_Replica\UK --port 27019
// mongod --replSet rs1 --dbpath F:\Mongo_Replica\INDIA --port 27020

// 





//create folder mongo-replica
//create folders - usa,uk,india insside mongo-replica folder

//mongod -replSet rs1 --dbpath "c:\mongo-replica\usa" --port 27018
//mongod -replSet rs1 --dbpath "c:\mongo-replica\uk" --port 27019
// mongod -replSet rs1 --dbpath "c:\mongo-replica\india" --port 27020
//mongosh --port 27018
rs.initiate({
    _id:"rs1",
    members:[
        {_id:0,host:"127.0.0.1:27018"},
        {_id:1,host:"127.0.0.1:27019"},
        {_id:2,host:"127.0.0.1:27020"}
    ]
})

//rs.config()
//rs.status()

//new tab
//mongosh "mongodb://127.0.0.1:27018,127.0.0.1:27019,127.0.0.1:27020/?replicaSet=rs1"

//use mydatabase
//db.users.insertOne({name:"vishnu",age:21})

// for closing / shutting down the replica set
// db.shutdownServer()



//...............-------------------------------------------------------------------------------------------


//Create folder mongo-replica
//Create folders - usa, uk, india
//inside mongo-replica folder

//mongod -replSet rs1 --dbpath "d:\mongo-replica\usa" --port 27018
//mongod -replSet rs1 --dbpath "d:\mongo-replica\uk" --port 27019
//mongod -replSet rs1 --dbpath "d:\mongo-replica\india" --port 27020

//mongosh --port 27018

rs.initiate({
    _id:"rs1",
    members:[
        {_id:0,host:"127.0.0.1:27018"},
        {_id:1,host:"127.0.0.1:27019"},
        {_id:2,host:"127.0.0.1:27020"}
    ]
})

//rs.config()

//rs.status()

//new tab
//mongosh "mongodb://127.0.0.1:27018,127.0.0.1:27019,127.0.0.1:27020/?replicaSet=rs1"

//use mydatabase

//db.users.insertOne({name:"Sumanth",age:21})

//mongosh --port 27019
//db.getMongo().setReadPref("secondary")
//use mydatabase
//db.users.find()

//mongosh --port 27020
//db.getMongo().setReadPref("secondary")
//use mydatabase
//db.users.find()

//db.shutdownServer()


