// login to replica set
// created hdfcbank database


const session = db.getMongo().startSession()

session.startTransaction()

var usersCollection = session.getDatabase("hdfcbank").customers
db.usersCollection.updateOne({_id:"c1"},{$inc:{balance:-100}})
db.usersCollection.updateOne({_id:"c2"},{$inc:{balance:+100}})

session.commitTransaction()
session.endSession()


// date: 09-02-2026, Friday

db.courses.aggregate([
  {
    $lookup: {
      from: "modules",
      let: { courseId: "$_id" },
      pipeline: [
        {
          $match: {
            $expr: {
              $eq: ["$courseId", "$$courseId"]
            }
          }
        }
      ],
      as: "modules"
    }
  }
])



// Nested $lookup (multi-level join): joining hierarchical collections
// Example: courses → modules → lessons using $lookup inside $lookup pipeline

db.courses.aggregate([
  {
    $lookup: {
      from: "modules",
      let: { courseId: "$_id" },
      pipeline: [
        {
          $match: {
            $expr: {
              $eq: ["$courseId", "$$courseId"]
            }
          }
        },
        {
          $lookup: {
            from: "lessons",
            let: { moduleId: "$_id" },
            pipeline: [
              {
                $match: {
                  $expr: {
                    $eq: ["$moduleId", "$$moduleId"]
                  }
                }
              }
            ],
            as: "lessons"
          }
        }
      ],
      as: "modules"
    }
  }
])


// ............................................................................

db.courses.aggregate([
  {
    $lookup: {
      from: "modules",
      let: { courseId: "$_id" },
      pipeline: [
        { $match: { $expr: { $eq: ["$courseId", "$$courseId"] } } },
        {$lookup:{
          from:"lessons",
          let:{moduleId:"$_id"},
          pipeline:[
            {$match:{$expr:{$eq:["$moduleId","$$moduleId"]}}}
          ],
          as:"lessons"
        }}
      ],
      as: "modules",
    },
  },
]);