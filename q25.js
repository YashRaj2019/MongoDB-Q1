// shard: 

// create folder DB_Shards
// create 6 folders inside DB_Shards named as conf, confr1, s1, s1r, s2 s2r

// Note: These 6 folders represent the configuration servers and shard servers for a MongoDB sharded cluster setup.
// located in 6 different locations of countries

// mongod --configsvr --replSet cf --dbpath F:\DB_Shards\conf --port 27018
// mongod --configsvr --replSet cf --dbpath F:\DB_Shards\confr --port 27019

// mongosh --port 27018
rs.initiate({
   _id:"cf",
   members:[
       {_id:0,host:"127.0.0.1:27018"},
       {_id:1,host:"127.0.0.1:27019"}
   ]
})

rs.config()
rs.status()


// start mongod instances for shard servers

// mongod --shardsvr --replSet s1 --dbpath F:\DB_Shards\s1 --port 27020
// mongod --shardsvr --replSet s1 --dbpath F:\DB_Shards\s1r --port 27021

// mongosh --port 27020
rs.initiate({
   _id:"s1",
   members:[
       {_id:0,host:"127.0.0.1:27020"},
       {_id:1,host:"127.0.0.1:27021"}
   ]
})

rs.config()
rs.status()

// start mongod instances for second shard servers

// mongod --shardsvr --replSet s2 --dbpath F:\DB_Shards\s2 --port 27022
// mongod --shardsvr --replSet s2 --dbpath F:\DB_Shards\s2r --port 27023

// mongosh --port 27022

rs.initiate({
   _id:"s2",
   members:[
       {_id:0,host:"127.0.0.1:27022"},
       {_id:1,host:"127.0.0.1:27023"}
   ]
})

rs.config()
rs.status()


// mongos --configdb cf/127.0.0.1:27018,127.0.0.1:27019 --port 27050

// mongosh --port 27050

// sh.addShard("s1/127.0.0.1:27020,127.0.0.1:27021")
// sh.addShard("s2/127.0.0.1:27022,127.0.0.1:27023")

// sh.status()

// use icici

// sh.enableSharding("icici")

// sh.shardCollection("icici.customers",{_id:1})

// sh.getShardedDataDistribution()

// show collections

// db.customers.insertOne({name:"vishnu",age:21})

// db.customers.find()

for(let i=2;i<=10000;i++){
    db.customers.insertOne({
        _id:i,
        name:"customer"+i,
        age:20+i
    })
}

for(let i=10001;i<=20000;i++){
    db.customers.insertOne({
        _id:i,
        name:"customer"+i,
        age:20+i
    })
}
for(let i=20001;i<=50000;i++){
    db.customers.insertOne({
        _id:i,
        name:"customer"+i,
        age:20+i
    })
}

for(let i=50001;i<=100000;i++){
    db.customers.insertOne({
        _id:i,
        name:"customer"+i,
        age:20+i
    })
}


// go new tab
// mongosh --port 27020
// show dbs, check it is primary or secondary, check the data distribution

// mongosh --port 27022
// show dbs, check it is primary or secondary, check the data distribution




// set config servers, shard servers and mongos instances using the respective ports to verify the cluster status and data distribution
// use config
// use it when size > 1mb

db.settings.updateOne({_id:"chunksize"},{$set:{value:1}}, {upsert:true})

for(let i=100001;i<=120000;i++){
    db.customers.insertOne({
        _id:i,
        name:"customer"+i,
        age:20+i
    })
}

for(let i=120001;i<=150000;i++){
    db.customers.insertOne({
        _id:i,
        name:"customer"+i,
        age:20+i
    })
}
for(let i=150001;i<=18000;i++){
    db.customers.insertOne({
        _id:i,
        name:"customer"+i,
        age:20+i
    })
}
// for shutting down the cluster
// db.shutdownServer()





// ...................------------------------------------------------------------------------------


//Create folder dbshards
//create folders conf, confr, s1, s1r, s2, s2r
//inside dbshards
//Note: These 6 folders represent servers
//located in 6 different locations or countries
//mongod --configsvr -replSet cf --dbpath "d:\dbshards\conf" --port 27018
//mongod --configsvr -replSet cf --dbpath "d:\dbshards\confr" --port 27019
//mongosh --port 27018
rs.initiate({
  _id: "cf",
  members: [
    { _id: 0, host: "127.0.0.1:27018" },
    { _id: 1, host: "127.0.0.1:27019" },
  ],
});

rs.config()

rs.status()

//mongod --shardsvr -replSet s1 --dbpath "d:\dbshards\s1" --port 27020
//mongod --shardsvr -replSet s1 --dbpath "d:\dbshards\s1r" --port 27021

//mongosh --port 27020
rs.initiate({
  _id: "s1",
  members: [
    { _id: 0, host: "127.0.0.1:27020" },
    { _id: 1, host: "127.0.0.1:27021" },
  ],
});

rs.config()

rs.status()

//mongod --shardsvr -replSet s2 --dbpath "d:\dbshards\s2" --port 27022
//mongod --shardsvr -replSet s2 --dbpath "d:\dbshards\s2r" --port 27023

//mongosh --port 27022
rs.initiate({
  _id: "s2",
  members: [
    { _id: 0, host: "127.0.0.1:27022" },
    { _id: 1, host: "127.0.0.1:27023" },
  ],
});

rs.config()

rs.status()

//new tab
//mongos --configdb cf/127.0.0.1:27018,127.0.0.1:27019 --port 27050

//new tab
//mongosh --port 27050
sh.addShard("s1/127.0.0.1:27020,127.0.0.1:27021")
sh.addShard("s2/127.0.0.1:27022,127.0.0.1:27023")
sh.status()
//use icici
sh.enableSharding("icici")
sh.shardCollection("icici.customers",{_id:1})

sh.getShardedDataDistribution()

//show collections

//db.customers.insertOne({_id:1,name:"customer1"})

//use config
db.settings.updateOne(
  { _id: "chunksize" },
  { $set: { value: 1 } },
  { upsert: true }
)

for(let i=1;i<=10000;i++){
    db.customers.insertOne({
        _id:i,
        name:"customer"+i
    })
}
