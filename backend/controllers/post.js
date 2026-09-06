const Post = require('../models/post');
const mongoose = require('mongoose');

const isValidPostId = id => mongoose.Types.ObjectId.isValid(id);

exports.createPost = (req, res, next) => {

    let imagePath = "";

    if (req.file) {
        const url = req.protocol + "://" + req.get("host");
        imagePath = url + "/images/" + req.file.filename;
    }

    const post = new Post({
        title: req.body.title,
        content: req.body.content,
        imagePath: imagePath,
        creator: req.userData.userId
    });
    
    
    post.save()
    .then(createdPost => {
        res.status(201).json({
            message: 'Post added successfully!',
            post: {
                ...createdPost._doc,
                id: createdPost._id
            }
        });
    })
     .catch(error => {
    console.log(error);
    res.status(500).json({
      message: 'Creating post failed!'
    });
     });
};

exports.updatePost = (req, res, next) => {
    if (!isValidPostId(req.params.id)) {
        return res.status(400).json({ message: "Invalid post ID!" });
    }

    let imagePath = req.body.imagePath || "";

    if (req.file) {
        const url = req.protocol + "://" + req.get("host");
        imagePath = url + "/images/" + req.file.filename;
    }

    const update = {
        title: req.body.title,
        content: req.body.content,
        imagePath: imagePath
    };
    Post.updateOne({ _id: req.params.id, creator: req.userData.userId }, update)
    .then(result => {
        if (result.matchedCount > 0){
            res.status(200).json({
            message: "Post updated successfully!",
            imagePath: imagePath,
            post: update
        });
        } else{
            res.status(404).json({
            message: "Post not found or not authorized!"
            });
        }
    })
    .catch(error => {
        res.status(500).json({
            message: "Couldn't update post!"
        })
    });
};
exports.getPosts = (req, res, next) => {

    const pageSize = +req.query.pagesize;
    const currentPage = +req.query.page;

    const postQuery = Post.find();

    if (pageSize && currentPage) {
        postQuery.skip(pageSize * (currentPage - 1)).limit(pageSize);
    }

    let fetchedPosts;
    postQuery
        .then(documents => {
            fetchedPosts = documents;
            return Post.countDocuments();
        })
        .then(count => {
            res.status(200).json({
                message: 'Posts fetched successfully!',
                posts: fetchedPosts,
                maxPosts: count
            });
        })
        .catch(error => {
        res.status(500).json({
            message: "Fetching post failed!"
        })
});
};
exports.getPost = (req, res, next) => {
    if (!isValidPostId(req.params.id)) {
        return res.status(400).json({ message: "Invalid post ID!" });
    }
    Post.findById(req.params.id).then(post => {
        if (post) {
            res.status(200).json(post);
        } else {
            res.status(404).json({ message: "Post not found!" });
        }
    }).catch(error => {
        res.status(500).json({
            message: "Fetching post failed!"
        })
    });
};
exports.deletePost = (req, res, next) => {
    if (!isValidPostId(req.params.id)) {
        return res.status(400).json({ message: "Invalid post ID!" });
    }
  Post.deleteOne({
    _id: req.params.id,
    creator: req.userData.userId
  })
  .then(result => {
    if (result.deletedCount > 0) {
      res.status(200).json({
        message: "Post deleted successfully!"
      });
    } else {
            res.status(404).json({
                message: "Post not found or not authorized!"
      });
    }
  }).catch(error => {
        res.status(500).json({
            message: "Fetching post failed!"
        })
});
};
