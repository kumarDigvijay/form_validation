const express = require('express');
const app = express();
const port = 3000;
const { body, validationResult } = require('express-validator')


app.set('view engine', 'ejs')
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

var validationRegistration = [
    body('username')
        .notEmpty().withMessage('Username is requred')
        .isLength({ min: 3, max: 10 }).withMessage('username is must atleast three chars long.')
        .trim()
        .isAlpha().withMessage('letters only requred')
        .custom(value => {
            if (value === 'admin') {
                throw new Error('Username "admin" is not allowed')
            }
            return true
        })
        .customSanitizer(value => value.toLowerCase()),
    body('useremail')
        .isEmail().withMessage('useremail provide valid')
        .normalizeEmail(),
    body('userpass')
        .isLength({ min: 3, max: 10 }).withMessage('password must between three and ten')
        .isStrongPassword().withMessage('password must be strong'),
    body('userage')
        .isNumeric().withMessage('age must be number')
        .isInt({ min: 18 }).withMessage('age must be 18 tears old'),
    body('usercity')
        .isIn(['Delhi', 'Agra', 'Goa', 'Mumbai'])
        .withMessage('city choose from here')
]

app.get('/', (req, res) => {
    res.render('myForm', { errors: 0 })
})

app.post('/saveform', validationRegistration, (req, res) => {
    const error = validationResult(req)
    if (error.isEmpty()) {
        res.send(req.body)
    }
    res.render('myform', { errors: error.array() })
})


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});