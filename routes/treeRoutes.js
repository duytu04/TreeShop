// const express = require('express');
// const router = express.Router();
// const Tree = require('../models/Tree');

// router.get('/', (req, res) => {
//   Tree.find({}, (err, trees) => {
//     if (err) console.log(err);
//     res.render('index', { trees: trees });
//   });
// });

// router.get('/about', (req, res) => {
//   res.render('about');
// });

// router.post('/add', (req, res) => {
//   const { treename, description, image } = req.body;
//   if (!treename || !description) {
//     return res.status(400).send('Tên cây và mô tả là bắt buộc');
//   }
//   const newTree = new Tree({ treename, description, image });
//   newTree.save((err) => {
//     if (err) console.log(err);
//     res.redirect('/');
//   });
// });

// router.post('/reset', (req, res) => {
//   Tree.deleteMany({}, (err) => {
//     if (err) console.log(err);
//     res.redirect('/');
//   });
// });

// module.exports = router;


const express = require('express');
const router = express.Router();
const Tree = require('../models/Tree');

router.get('/', (req, res) => {
  Tree.find({}, (err, trees) => {
    if (err) console.log(err);
    res.render('index', { trees: trees });
  });
});

router.get('/about', (req, res) => {
  res.render('about');
});

router.post('/add', (req, res) => {
  const { treename, description, image } = req.body;
  if (!treename || !description) {
    return res.status(400).send('Tên cây và mô tả là bắt buộc');
  }
  const newTree = new Tree({ treename, description, image });
  newTree.save((err) => {
    if (err) console.log(err);
    res.redirect('/');
  });
});

router.post('/reset', (req, res) => {
  Tree.deleteMany({}, (err) => {
    if (err) console.log(err);
    res.redirect('/');
  });
});

router.post('/update/:id', (req, res) => {
  const { treename, description, image } = req.body;
  if (!treename || !description) {
    return res.status(400).send('Tên cây và mô tả là bắt buộc');
  }
  Tree.findByIdAndUpdate(req.params.id, { treename, description, image }, (err) => {
    if (err) console.log(err);
    res.redirect('/');
  });
});

router.post('/delete/:id', (req, res) => {
  Tree.findByIdAndRemove(req.params.id, (err) => {
    if (err) console.log(err);
    res.redirect('/');
  });
});

module.exports = router;