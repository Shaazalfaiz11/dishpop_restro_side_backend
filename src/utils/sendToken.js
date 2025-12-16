const sendToken = (user, statusCode, message, res) => {
  const token = user.getJWTToken();

  const cookieExpireDays = Number(process.env.COOKIE_EXPIRE) || 7;

  res
    .status(statusCode)
    .cookie("token", token, {
      expires: new Date(
        Date.now() + cookieExpireDays * 24 * 60 * 60 * 1000
      ),
      httpOnly: true,
      secure: true,        // 🔥 ALWAYS true on Render
      sameSite: "none",    // 🔥 REQUIRED for cross-origin
      path: "/",           // 🔥 IMPORTANT
    })
    .json({
      success: true,
      message,
      user: {
        username: user.username,
        restaurantName: user.restaurantName,
        name: user.ownerName,
        email: user.email,
        phone: user.phone,
      },
    });
};

module.exports = sendToken;
