const express = require('express');
const CORS = require('cors');
const mongoose = require('mongoose');

const app = express();


const port = 3000;
app.use(express.json({ limit: '500mb' }));

app.use(CORS());

const User = require('./models/user');
const Code = require('./models/auth');
const Request = require('./models/requ');
const Info = require('./models/info');

const mongoStr = "mongodb+srv://admin:ih8usomuch@apexhubmain.vmaif8z.mongodb.net/ApexHub?retryWrites=true&w=majority&appName=apexhubmain"

mongoose.connect(mongoStr)
.then(() => console.log('connected'))
.catch(err => console.error(err));

const actData = [
    {
        "user":"admin",
        "pass":"rizzler",
        "pfp":"stuff",
        "lvl":"4"
    }
]

app.get('/info', async (req, res) => {
    const ifo = await Info.find();
    res.json(ifo)
})

app.get('/accounts', async (req, res) => {
    const acts = await User.find();
    res.json(acts)
})

app.get('/codes', async (req, res) => {
    const cds = await Code.find();
    res.json(cds);
})




app.get('/requests', async (req,res) => {
    const reqs = await Request.find()
    res.json(reqs);
})

app.post('/accounts', async (req, res) => {
    const { user, pass, lvl, pfp } = req.body;

    const foundUser = await User.findOne({ user });
    
    foundUser.pass = pass;
    foundUser.lvl = lvl;
    foundUser.pfp = pfp;
    await foundUser.save();
})


app.post('/codes', async (req,res) => {
    const { code } = req.body;

    const newCode = new Code({ code });
    await newCode.save()
    
})

app.post('/rcodes', async (req, res) => {
    const {code} = req.body;

    try {
        const result = await Code.deleteMany({ code });

        res.json({ message: `Deleted ${result.deletedCount}`})
    } catch(err) {
        console.error(err)
    }
})
app.post('/signup', async (req, res) => {
    const {user, pass, pfp, lvl} = req.body;

    const existingUser = await User.findOne({ user });
    if(!existingUser) {
        const newUser = new User({user, pass, pfp, lvl})
        await newUser.save();
    } else {
        res.status(400)
    }
})

app.post('/requests', async (req,res) => {
    const { user, pass, pfp} = req.body;

    const newUserRequest = new Request({ user, pass, pfp });
    await newUserRequest.save()

    res.status(200).json({ success: true })
})


app.post('/info', async (req, res) => {
    const { version, announcement } = req.body;

    const stuff = await Info.findOne();

    stuff.version = version;
    stuff.announcement = announcement;
    await stuff.save()
});

app.listen(port, () => {
    console.log(`Hosted on ${port}`)
})