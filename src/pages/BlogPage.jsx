import React from "react";
import "./BlogPage.css";

function BlogPage() {
  return (
    <div className="blog-page">
      <h1>EventSathi Blog</h1>
      <p className="blog-intro">
        Explore articles, tips, and inspiration for planning unforgettable events.
      </p>

      <div className="blog-list">
        <div className="blog-post">
          <h3>5 Creative Themes for Your Next Party</h3>
          <p>
            Discover unique party themes that will leave your guests talking for years.
          </p>
          <button className="read-more-btn" onClick={() => alert("Read more coming soon!")}>
            Read More
          </button>
        </div>

        <div className="blog-post">
          <h3>How to Send Digital Invitations</h3>
          <p>
            A quick guide on crafting beautiful digital invites for weddings, birthdays, and more.
          </p>
          <button className="read-more-btn" onClick={() => alert("Read more coming soon!")}>
            Read More
          </button>
        </div>

        <div className="blog-post">
          <h3>Planning Diwali Events Like a Pro</h3>
          <p>
            Tips for organizing stunning Diwali gatherings with lights, colors, and sweets!
          </p>
          <button className="read-more-btn" onClick={() => alert("Read more coming soon!")}>
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}

export default BlogPage;
