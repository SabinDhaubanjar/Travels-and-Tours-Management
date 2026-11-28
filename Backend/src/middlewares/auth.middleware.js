async function isAuth(req,res,next){


  const sessionId = req.cookies.sessionId;
    if(!sessionId){
    return res.status(409).json({
      message: "Unauthorized"
    })
  }
  console.log(sessionId)

  next()

}

module.exports = {isAuth}