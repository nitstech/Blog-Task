const router = require("express").Router();
const Post = require("../models/Post");
const auth = require("../middleware/auth");

router.post("/", auth, async (requestAnimationFrame, res) => {
    const post = await Post.create({
        ...req.body,
        author : req.user.id});
        res.json(post);
    });
router.get("/", async (req, res) => {
    const { search = "", page = 1, limit = 5 } = req.query;

    const posts = await Post.find({
        status: "published",
        $or: [
            {title: { $regex: search, $options: "i"}},
            {content: { $regex: search, $options:"i"}},
             {tags: { $regex: search, $options:"i"}}
        ]
    })
    .skip((page -1) * limit)
    .limit(parseInt(limit));

    res.json(posts);
  });

  router.put("/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    
    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not authorized" });
    }

    
    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } 
    );

    
    return res.json(updatedPost);

  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
});

 router.delete("/:id", auth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ msg: "Post not found" });
    }

    
    if (post.author.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not authorized" });
    }

    await Post.findByIdAndDelete(req.params.id);

    return res.json({ msg: "Post deleted" });

  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
});

  module.exports = router;