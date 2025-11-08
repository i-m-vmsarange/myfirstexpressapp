1. creating sessions across routes and destroying sessions

   - To create sessions

   1. install session package - using command : npm install express-session

   - To creat session : req.session.koibhinaam = koibhivalue;
   - To read session : req.session.koibhinaam
   - To destroy session : req.session.destroy(callback function(err){
     throw err;
     })

2. creating cookies across routes and destryoing cookies
   1. To create cookie - res.cookie("name",value); // As we are creating cookie from server on browser i.e client we use "res.cookie"
   2. To read cookie - req.cookies.name // As they are present on the browser we are requesting to read so we use request
   3. To delete cookie - res.clearCookie("nameofCookie) // to delete cookie from server we use respond i.e res.clearCookie()
