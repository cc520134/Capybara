"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 hero-gradient opacity-10 dark:opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background dark:to-[#0a0a0a]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            你好，我是
            <span className="gradient-text"> Capybara</span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 mb-8"
          >
            全栈开发者 | UI/UX 设计师 | 游戏开发者
          </motion.p>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
          >
            致力于成为真正的 AI 工程师（The Real AI Engineer）。全栈开发及游戏开发综合技能，专注于构建高性能、用户友好的数字体验更高质量、高效率完成每一个任务。
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("portfolio")}
              className="gradient-bg text-black px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              查看作品
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("contact")}
              className="gradient-bg text-black px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              联系我
            </motion.button>
          </motion.div>
        </div>

        {/* 代码片段展示区 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-16"
        >

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 代码片段 1 */}
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="rounded-xl overflow-hidden shadow-2xl bg-gray-900/90 border border-gray-800"
            >
              <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-sm text-gray-400">python</span>
              </div>
              <div className="p-6 overflow-x-hidden">
                <pre className="text-sm font-mono text-green-400 whitespace-pre-wrap">
                  <code>
{`@app.route('/users/<string:username>', methods=['GET'])
def get_user(username):
    cursor = db.cursor()
    query = "SELECT * FROM users WHERE username = %s"
    values = (username,)
    cursor.execute(query, values)
    result = cursor.fetchone()

    if result:
        user = User(result[0], result[1], result[2])
        return jsonify(id=user.id, username=user.username, password=user.password), 200
    else:
        return jsonify(message="User not found"), 404`}
                  </code>
                </pre>
              </div>
            </motion.div>

            {/* 代码片段 2 */}
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="rounded-xl overflow-hidden shadow-2xl bg-gray-900/90 border border-gray-800"
            >
              <div className="bg-gray-800 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <span className="text-sm text-gray-400">javascript</span>
              </div>
              <div className="p-6 overflow-x-hidden">
                <pre className="text-sm font-mono text-blue-400 whitespace-pre-wrap">
                  <code>
{`async function fetchData() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();
        
        const container = document.getElementById('data-container');
        container.innerHTML = '';
        
        data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'data-card';
            card.innerHTML = '\n                <h4>' + item.title + '</h4>\n                <p>' + item.description + '</p>\n            ';
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}`}
                  </code>
                </pre>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}