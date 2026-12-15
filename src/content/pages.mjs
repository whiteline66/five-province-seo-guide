export const pages = [
  {
    path: "/",
    navLabel: "路线总览",
    eyebrow: "广州出发 · 2026.10.30—11.08",
    title: "陕豫苏皖赣10天路线：广州出发火车加自驾学生行程",
    description:
      "三人10天从广州经西安、洛阳、开封、南京、宣城、黄山和上饶返回，汇总实际行程、交通住宿、门票、美食和约2004元共同费用。",
    h1: "陕豫苏皖赣10天路线",
    lead:
      "这是三人从广州出发的真实执行记录：三段普速火车、两段异地租车、六晚住宿和一日黄山徒步。宣城只作为中转住宿，没有安排敬亭山。",
    updated: "2026-12-13",
    body: `
      <section class="hero-panel" aria-labelledby="route-summary">
        <div>
          <p class="section-kicker">实际路线</p>
          <h2 id="route-summary">10天穿越5省，完成高强度城市与登山组合</h2>
          <p>从广州乘坐普速列车到西安，随后租车串联洛阳和开封；再乘夜车到南京，继续租车经宣城中转前往黄山，最后从上饶乘夜车返回广州。</p>
        </div>
        <dl class="metric-grid">
          <div><dt>行程天数</dt><dd>10天</dd></div>
          <div><dt>同行人数</dt><dd>3人</dd></div>
          <div><dt>共同费用</dt><dd>约2054元/人</dd></div>
          <div><dt>餐饮记录</dt><dd>14项</dd></div>
        </dl>
      </section>

      <section class="content-section" aria-labelledby="route-order">
        <div class="section-heading">
          <p class="section-kicker">路线顺序</p>
          <h2 id="route-order">沿线城市</h2>
        </div>
        <ol class="route-strip" aria-label="城市顺序">
          <li>广州</li><li>西安</li><li>洛阳</li><li>开封</li><li>南京</li>
          <li>宣城</li><li>黄山</li><li>上饶</li><li>广州</li>
        </ol>
        <button class="copy-route" type="button" data-copy-route="广州 → 西安 → 洛阳 → 开封 → 南京 → 宣城 → 黄山 → 上饶 → 广州">
          复制完整路线
        </button>
        <p class="note">行程使用Z230、K2668和K511三段普速火车，以及西安至开封、南京至上饶两段异地租车。车次与票价属于本次历史记录。</p>
      </section>

      <section class="content-section" aria-labelledby="route-phases">
        <div class="section-heading">
          <p class="section-kicker">路线节奏</p>
          <h2 id="route-phases">五段行程，三次夜间接续</h2>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>日期</th><th>路段</th><th>本次重点</th><th>强度</th></tr></thead>
            <tbody>
              <tr><td>10.30—11.01</td><td>广州 → 西安 → 洛阳</td><td>城墙、大唐不夜城、陕历博、兵马俑，夜驾到洛阳</td><td>高</td></tr>
              <tr><td>11.02—11.03</td><td>洛阳 → 开封</td><td>龙门石窟、洛邑古城、开封府、清明上河园</td><td>高</td></tr>
              <tr><td>11.04—11.05</td><td>开封 → 南京 → 宣城</td><td>明孝陵、中山陵外围、遇难同胞纪念馆</td><td>中高</td></tr>
              <tr><td>11.06—11.07</td><td>宣城 → 黄山汤口 → 上饶</td><td>黄山云谷索道上、玉屏索道下，5小时自驾到上饶</td><td>最高</td></tr>
              <tr><td>11.08</td><td>上饶 → 广州</td><td>K511返回广州白云站</td><td>低</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="content-section" aria-labelledby="who-for">
        <div class="section-heading">
          <p class="section-kicker">执行结论</p>
          <h2 id="who-for">这条路线最大的优点与问题</h2>
        </div>
        <div class="two-column">
          <div class="info-card">
            <h3>做得比较好的部分</h3>
            <ul>
              <li>陕历博、兵马俑、龙门石窟和黄山都在预约后顺利完成</li>
              <li>酒店位置整体围绕车站、地铁和换乘中心选择，衔接紧凑</li>
              <li>黄山选择云谷索道上、玉屏索道下，13:00即可下山</li>
              <li>餐饮与共同费用分别记录，主要支出可以回查</li>
            </ul>
          </div>
          <div class="info-card warning">
            <h3>需要调整的部分</h3>
            <ul>
              <li>明孝陵停车需要提前预约，租车当天才拿到车牌会增加不确定性</li>
              <li>中山陵到达时临近闭馆，本次只在外部停留15分钟</li>
              <li>宣城没有游玩价值，建议只住宿或直接前往黄山</li>
              <li>汤口到上饶连续驾驶5小时且未休息，不适合单人照搬</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="content-section" aria-labelledby="actual-changes">
        <div class="section-heading">
          <p class="section-kicker">计划与实际</p>
          <h2 id="actual-changes">三处最重要的变化</h2>
        </div>
        <div class="three-column">
          <article class="info-card"><h3>取消敬亭山</h3><p>宣城只承担住宿中转。到达黄山汤口后休息，把时间和体力留给第二天登山。</p></article>
          <article class="info-card"><h3>中山陵未进入</h3><p>从明孝陵结束后已临近闭馆，只在外部短暂停留。下次应把两处陵园单独安排一天。</p></article>
          <article class="info-card"><h3>黄山遇大雾</h3><p>景色可见度有限，热门区域拥挤，但整体路线仍按计划完成，体力消耗在可接受范围。</p></article>
        </div>
      </section>

      <section class="content-section" aria-labelledby="read-next">
        <div class="section-heading">
          <p class="section-kicker">阅读路径</p>
          <h2 id="read-next">从路线到城市、交通和费用</h2>
        </div>
        <div class="link-grid">
          <a class="link-card" href="/itinerary/"><strong>每日行程</strong><span>查看10天实际时间线和计划偏差</span></a>
          <a class="link-card" href="/food/"><strong>城市美食</strong><span>14项店面、人均价格和本人评分</span></a>
          <a class="link-card" href="/transport/"><strong>交通与住宿</strong><span>火车、租车、接驳和六晚住宿</span></a>
          <a class="link-card" href="/official-info/"><strong>官方信息</strong><span>门票、预约、票价与交通来源</span></a>
          <a class="link-card" href="/budget-faq/"><strong>费用与问答</strong><span>共同费用约2054元和餐饮明细</span></a>
          <a class="link-card" href="/huangshan/"><strong>黄山路线</strong><span>大雾中的云谷上、玉屏下</span></a>
        </div>
      </section>
    `
  },
  {
    path: "/itinerary/",
    navLabel: "每日行程",
    eyebrow: "10天实际执行记录",
    title: "陕豫苏皖赣10天每日行程：西安洛阳开封南京黄山时间线",
    description:
      "按Day1至Day10记录广州、西安、洛阳、开封、南京、宣城、黄山和上饶的实际出发时间、到达时间、景点顺序与计划变化。",
    h1: "10天每日行程时间线",
    lead:
      "以下时间来自三人实际执行记录，包括晚到博物馆、中山陵闭馆、取消敬亭山和汤口到上饶连续驾驶5小时。它适合复盘，不建议未经调整直接照搬。",
    updated: "2026-12-13",
    body: `
      <section class="content-section" aria-labelledby="itinerary-table">
        <div class="section-heading">
          <p class="section-kicker">日期与地点</p>
          <h2 id="itinerary-table">Day 1 至 Day 10 实际执行</h2>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>日期</th><th>路线</th><th>实际时间与安排</th><th>计划变化或提示</th></tr>
            </thead>
            <tbody>
              <tr><td>10.30</td><td>广州 → 西安</td><td>11:10广州北乘Z230，21小时46分。</td><td>普速列车过夜，准备食物、充电设备和保暖衣物。</td></tr>
              <tr><td>10.31</td><td>西安</td><td>08:56到西安站；打车约20分钟到酒店；午间吃饭；15:30上城墙；17:00乘车去大唐不夜城；20:00离开。</td><td>酒店入住等待较长；城墙从永宁门步行到含光门约1小时。</td></tr>
              <tr><td>11.01</td><td>西安 → 洛阳</td><td>10:30退房、11:00取车；14:00到陕历博参观1.5小时；随后驾车约2小时到兵马俑；18:30离开、充电1小时；夜驾约5小时，00:00到洛阳。</td><td>停车排队导致博物馆晚到；兵马俑临近闭馆，官方讲解已下班。</td></tr>
              <tr><td>11.02</td><td>洛阳 → 开封</td><td>00:00入住；11:00起床、11:30午饭；13:00驾车去龙门石窟，游览约3小时；傍晚去洛邑古城；夜间驾车去开封，00:30到达。</td><td>龙门石窟全程步行约3小时；洛邑古城免费预约。</td></tr>
              <tr><td>11.03</td><td>开封</td><td>10:00起床；12:00到开封府约1小时；14:00到清明上河园约2小时；21:00还车并充电约1小时；22:00到开封站。</td><td>还车验车很快，还车后到站约20分钟；01:37乘K2668。</td></tr>
              <tr><td>11.04</td><td>开封 → 南京</td><td>01:37乘K2668；11:00到南京站，北广场打车约20分钟取车；15:00到明孝陵，游览约30分钟；临近闭馆到中山陵，外部停留15分钟。</td><td>明孝陵停车需预约且当天才拿到车牌；中山陵未能进入核心区域。</td></tr>
              <tr><td>11.05</td><td>南京 → 宣城</td><td>下午预约参观遇难同胞纪念馆约2小时；18:00从纪念馆出发，高速约146公里；20:30到宣城酒店。</td><td>中途没有休息；高速费48元/车。</td></tr>
              <tr><td>11.06</td><td>宣城 → 黄山汤口</td><td>宣城只住宿中转；16:00到汤口云海艺术精选民宿；23:00休息。</td><td>取消敬亭山；酒店步行到换乘中心，停车免费。</td></tr>
              <tr><td>11.07</td><td>黄山 → 上饶</td><td>06:00起床退房；06:40到换乘中心；景交30分钟；云谷索道后07:30开始登山；13:00玉屏索道下山；14:00回汤口；16:00驾车250公里、5小时；20:30到上饶站；23:59乘K511。</td><td>大雾天气，热门景点拥挤；没有百步云梯；连续驾驶中途未休息。</td></tr>
              <tr><td>11.08</td><td>上饶 → 广州</td><td>K511运行14小时18分，14:17抵达广州白云站。</td><td>返程后安排恢复时间。</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="content-section" aria-labelledby="schedule-risks">
        <div class="section-heading">
          <p class="section-kicker">执行复盘</p>
          <h2 id="schedule-risks">最需要调整的四处</h2>
        </div>
        <div class="two-column">
          <article class="info-card"><h3>西安当天过满</h3><p>陕历博停车排队后晚到，兵马俑临近闭馆，接着还要夜驾5小时。普通游客应拆成两天。</p></article>
          <article class="info-card"><h3>南京停车要先预约</h3><p>租车当天才拿到车牌，而明孝陵内部停车需要预约。下次应在取车后立即完成停车预约。</p></article>
          <article class="info-card"><h3>宣城可以跳过游玩</h3><p>本次实际只住宿一晚。更合理的方案是直接到汤口休息，把黄山扩展为两天。</p></article>
          <article class="info-card"><h3>返程驾驶没有休息</h3><p>汤口到上饶连续5小时且中途未停。普通游客应增加服务区和晚餐，并安排轮换驾驶。</p></article>
        </div>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">继续阅读</p><h2>查看城市详情和执行数据</h2></div>
        <div class="link-grid">
          <a class="link-card" href="/xian/"><strong>西安</strong><span>城墙、陕历博与兵马俑</span></a>
          <a class="link-card" href="/luoyang-kaifeng/"><strong>洛阳与开封</strong><span>龙门石窟、洛邑古城和两座古城</span></a>
          <a class="link-card" href="/nanjing/"><strong>南京</strong><span>明孝陵、中山陵与纪念馆</span></a>
          <a class="link-card" href="/huangshan/"><strong>黄山</strong><span>宣城中转和一日登山</span></a>
          <a class="link-card" href="/food/"><strong>城市美食</strong><span>14项餐饮记录与本人评分</span></a>
          <a class="link-card" href="/official-info/"><strong>官方核验</strong><span>票价、预约和交通来源</span></a>
        </div>
      </section>
    `
  },
  {
    path: "/xian/",
    navLabel: "西安",
    eyebrow: "Day 2—Day 3",
    title: "西安两天行程：城墙、陕西历史博物馆与兵马俑攻略",
    description:
      "西安两天行程：从广州抵达后串联城墙、大唐不夜城、陕西历史博物馆和兵马俑，附实际交通、参观时长与返程安排。",
    h1: "西安两天：城墙、博物馆与兵马俑",
    lead:
      "西安段把城墙、大唐不夜城、陕西历史博物馆和兵马俑压缩在两天内。本次只游览兵马俑博物馆，没有前往丽山园。",
    updated: "2026-12-12",
    body: `
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 2</p>
          <h2>抵达西安与城墙夜景</h2>
        </div>
        <div class="timeline">
          <article><time>08:56</time><div><h3>抵达西安站</h3><p>从广州北乘 Z230 到达。原计划9点抵达，实际08:56到站，随后打车约20分钟到钟鼓楼附近酒店，车费约15元。</p></div></article>
          <article><time>10:00</time><div><h3>酒店入住</h3><p>原计划9:30入住，实际先借临时房间整理行李。正式入住时前台较忙，又在柜台等待十几分钟。</p></div></article>
          <article><time>午间</time><div><h3>拾叁潮午饭</h3><p>午餐人均约41元，不需要等位。饭后返回酒店附近休整，准备下午上城墙。</p></div></article>
          <article><time>15:30</time><div><h3>前往西安城墙</h3><p>原计划15:00出发，实际15:30从钟楼站乘地铁2号线，在永宁门站下车。</p></div></article>
        </div>
        <p>酒店位置很好，出门就是钟楼，到回民街也很近，楼下有地铁，整体交通方便，卫生情况还可以。入住过程中等待时间偏长，如果很在意服务效率，需要预留入住缓冲。</p>
        <figure class="content-figure">
          <img
            src="/assets/photos/西安-钟楼.jpg"
            alt="西安钟楼与环岛街景鸟瞰"
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
          >
          <figcaption>西安钟楼与周边街景。住宿安排在钟鼓楼附近，便于衔接地铁和城墙路线。旅途实拍。</figcaption>
        </figure>
      </section>
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 2 · 城墙</p>
          <h2>从永宁门步行到含光门</h2>
        </div>
        <p>15:30从酒店出发，从钟楼站乘地铁2号线，在永宁门站下车，耗时约15分钟。出站后步行约5分钟到城墙入口。城墙门票人均约27元，可通过微信小程序或美团预约。</p>
        <p>本次从永宁门进入，沿城墙步行到含光门离开，全程约1小时。当天城墙人流不大，沿途卫生间和休息点较多，整体步行体验比较舒适。</p>
        <p>建议15:00左右上城墙，从永宁门进入。如果天气好，可以等傍晚落日；喜欢拍照或慢慢步行的人应优先选择这一段。不建议在天气恶劣或时间过紧时勉强安排。</p>
        <figure class="content-figure">
          <img
            src="/assets/photos/西安-永宁门.jpg"
            alt="西安城墙永宁门城楼与游客入口"
            width="1600"
            height="947"
            loading="lazy"
            decoding="async"
          >
          <figcaption>从西安地铁2号线抵达后，由永宁门进入城墙。旅途实拍。</figcaption>
        </figure>
        <div class="two-column">
          <figure class="content-figure">
            <img
              src="/assets/photos/西安-城墙步道.jpg"
              alt="西安城墙永宁门至含光门段的步道"
              width="1200"
              height="1601"
              loading="lazy"
              decoding="async"
            >
            <figcaption>城墙步道视野开阔，本段步行约一小时。旅途实拍。</figcaption>
          </figure>
          <figure class="content-figure">
            <img
              src="/assets/photos/西安-城墙门洞.jpg"
              alt="西安城墙门洞内部通向城外的步道"
              width="1200"
              height="1601"
              loading="lazy"
              decoding="async"
            >
            <figcaption>由含光门门洞离开城墙，结束约一小时的步行。旅途实拍。</figcaption>
          </figure>
        </div>
      </section>
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 2 · 大唐不夜城</p>
          <h2>从北广场走到街区末端</h2>
        </div>
        <p>原计划18:00到达，安排2小时。离开城墙后没有先吃晚饭，实际17:00从含光门附近乘坐606路公交前往，车程约1小时，票价约2元。</p>
        <p>实际从北广场进入，一路走到街区末端，全程约2小时。当晚人流还可以，休息、卫生间、餐饮和手机信号都比较方便。20:00离开后，从大雁塔站乘地铁3号线到小寨站，换乘2号线到钟楼站，用时约15分钟。</p>
        <p>大唐不夜城更适合喜欢古装打卡和拍照的游客，景区内有很多古装拍摄和穿古装的游客。不喜欢拥挤、拍照或夜间步行的人，可能会觉得这里只是一条普通步行街。本次体验符合预期，下次不需要调整。</p>
      </section>
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 3</p>
          <h2>博物馆与兵马俑的计划</h2>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>环节</th><th>原计划</th><th>实际执行</th><th>时间变化</th></tr></thead>
            <tbody>
              <tr><td>退房与取车</td><td>按上午行程衔接</td><td>10:30退房，11:00取车</td><td>取车顺利，停车和市区交通消耗部分时间</td></tr>
              <tr><td>陕西历史博物馆</td><td>13:00到达，参观2小时</td><td>14:00到达，参观约1.5小时</td><td>停车排队，整体比计划晚到</td></tr>
              <tr><td>兵马俑博物馆</td><td>16:30到达，参观2小时</td><td>临近闭馆到达，参观约1.5小时</td><td>实际18:30离开</td></tr>
              <tr><td>西安到洛阳</td><td>20:00左右出发，充电1小时</td><td>18:30离开兵马俑，充电1小时后走高速</td><td>夜间驾驶约5小时，约00:00到洛阳</td></tr>
            </tbody>
          </table>
        </div>
        <p class="note">陕历博和兵马俑之间自驾约2小时。当天下午连续参观两个大型景点，再夜驾去洛阳，整体安排比较仓促。</p>
      </section>
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 3 · 陕西历史博物馆</p>
          <h2>一个半小时看完主要展厅</h2>
        </div>
        <p>原计划13:00到达并参观2小时。实际10:30退房、11:00顺利取到租车，14:00到达博物馆。停车场需要排队，花了一些时间；预约、安检、验票和排队本身比较顺利，从停车场或入口走到展厅很近。</p>
        <p>本次参观了每个展厅，总共停留约1.5小时。馆内文物很多，热门展品附近经常有讲解团，拍照需要等团队移动后再找位置，人多时也会比较拥挤。休息区、卫生间和饮水比较方便。</p>
        <p>陕西历史博物馆适合大多数游客。只走一遍主要展厅，1.5小时基本够用；如果想认真欣赏文物和听讲解，需要预留更多时间。本次预约经验是提前5天、17:00放票，门票免费，停车一次5元。票务和放票规则可能调整，出发前仍需查看官方渠道。</p>
        <figure class="content-figure">
          <img
            src="/assets/photos/西安-陕西历史博物馆.jpg"
            alt="陕西历史博物馆主楼外景"
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
          >
          <figcaption>陕西历史博物馆主楼。热门时段游客较多，建议为排队和慢慢看展留出时间。旅途实拍。</figcaption>
        </figure>
      </section>
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 3 · 兵马俑</p>
          <h2>临近闭馆参观三座俑坑</h2>
        </div>
        <p>离开陕西历史博物馆后自驾约2小时到达兵马俑。停车位置距离入口约200—300米，停车费一次5元，步行到入口约10分钟。预约、验票和安检都很顺利。</p>
        <p>本次参观了1、2、3号俑坑和展厅，总停留约1.5小时，18:30离开。临近闭馆时游客已经不多，仍会遇到少量讲解团，官方讲解服务已经下班。这个时段适合安静看俑坑，但不适合依赖官方讲解的游客。</p>
        <p>离开兵马俑前没有吃晚饭。车辆充电约1小时，随后走高速前往洛阳，车程约5小时。出发前喝了咖啡，车上准备了零食垫肚子，整体夜间路况较稳定，但仍需要轮换驾驶并避免疲劳。</p>
        <p>这次没有前往丽山园。只游览兵马俑博物馆已经很有震撼感，但如果想完整理解秦始皇陵相关遗址，需要单独留出一天。当前安排比较仓促，更适合时间紧张、愿意接受夜间驾驶的游客；下次会为秦始皇陵区域预留完整一天。</p>
        <figure class="content-figure">
          <img
            src="/assets/photos/西安-兵马俑全景.jpg"
            alt="秦始皇帝陵博物院兵马俑一号坑全景"
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
          >
          <figcaption>临近闭馆时进入兵马俑展厅，队伍较少，可以完整观察俑坑整体布局。旅途实拍。</figcaption>
        </figure>
      </section>
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">继续阅读</p>
          <h2>把西安路线接进行程</h2>
        </div>
        <div class="link-grid">
          <a class="link-card" href="/itinerary/"><strong>每日行程</strong><span>查看10天路线中的西安时间线</span></a>
          <a class="link-card" href="/luoyang-kaifeng/"><strong>下一站：洛阳与开封</strong><span>从夜间驾车衔接到龙门石窟</span></a>
          <a class="link-card" href="/transport/"><strong>交通与住宿</strong><span>查看火车、租车和酒店位置</span></a>
          <a class="link-card" href="/budget-faq/"><strong>费用与问答</strong><span>核对已知费用和预约问题</span></a>
        </div>
      </section>
    `,
    faq: [
      {
        question: "西安两天能同时安排城墙、大唐不夜城、陕西历史博物馆和兵马俑吗？",
        answer: "<p>可以完成，但第二天会非常紧凑，还会接上夜间驾车去洛阳。更适合时间紧张、体力较好并且愿意轮换驾驶的游客。</p>"
      },
      {
        question: "西安住钟楼附近方便吗？",
        answer: "<p>钟楼附近到回民街很近，楼下有地铁，去永宁门和大雁塔方向都比较方便。本次酒店卫生和位置不错，但入住等待时间较长，建议预留缓冲。</p>"
      },
      {
        question: "西安城墙怎么走比较合适？",
        answer: "<p>本次从钟楼站乘地铁2号线到永宁门站，再步行约5分钟进入城墙。沿永宁门步行到含光门约1小时，下午15:00左右上墙并等到傍晚，光线会更适合拍照。</p>"
      },
      {
        question: "陕历博和兵马俑放在同一天现实吗？",
        answer: "<p>能够完成，但需要控制博物馆参观时间，并为两段自驾和停车预留时间。本次两个景点都约停留1.5小时，之后还要夜驾去洛阳，整体比较仓促。</p>"
      },
      {
        question: "只去兵马俑博物馆、不去丽山园值得吗？",
        answer: "<p>兵马俑博物馆本身已经很有震撼感，适合时间有限的游客。若想完整游览秦始皇陵区域，应单独预留一天，把丽山园和相关遗址一起安排。</p>"
      }
    ]
  },
  {
    path: "/luoyang-kaifeng/",
    navLabel: "洛阳与开封",
    eyebrow: "Day 4—Day 5",
    title: "洛阳开封两日路线：龙门石窟、洛邑古城、开封府与清明上河园",
    description:
      "整理洛阳龙门石窟、洛邑古城和开封府、清明上河园的两日路线，包含预约、门票、夜间驾驶和还车安排。",
    h1: "洛阳与开封：两座古城的紧凑两日",
    lead:
      "这一段从凌晨抵达洛阳开始，连续游览龙门石窟、洛邑古城、开封府和清明上河园，最后在开封还车并转乘夜车。",
    updated: "2026-12-10",
    body: `
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 4 · 洛阳住宿</p>
          <h2>凌晨抵达后的入住体验</h2>
        </div>
        <p>原计划凌晨2点到达洛阳。实际行程推进得更快，约00:00抵达民宿。老板提前主动联系确认到达时间，一直等到我们完成入住后才休息。民宿门口有免费停车位，对于自驾抵达的旅客很方便。</p>
        <p>房间非常干净，整体性价比很高，距离其他景点也不算远。房内有热水器和干净整洁的床铺，并提供洗衣机、烘干机。需要留意的是隔音一般，洗衣设备适合早点使用，晚上启动可能影响其他住客。</p>
        <p>这次住宿体验适合大多数来洛阳旅游的游客，介意隔音的人建议提前确认房型。如果下次再来洛阳，仍会选择这家住宿。</p>
      </section>
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 4 · 龙门石窟</p>
          <h2>从西北门一路步行到终点</h2>
        </div>
        <p>原计划13:40从西北门进入龙门石窟，安排4至5小时。实际11点起床，11:30出门吃午饭，13:00从住宿自驾出发，几分钟后到达停车场。停车、预约和检票都很顺利。</p>
        <p>这次从西北门进入后没有乘坐电瓶车，选择从头步行到尾。实际游览约3小时，人流很大，整体步行强度一般。石阶主要集中在登高看大佛的上行路段，下行相对轻松，返程时跟着人流离开景区。</p>
        <p>龙门石窟适合慢节奏、愿意边走边看的游客。更看重娱乐项目或刺激体验的游客需要谨慎考虑。这次路线安排符合预期，下次仍会采用相同计划。</p>
        <div class="three-column">
          <figure class="content-figure">
            <img
              src="/assets/photos/洛阳-龙门石窟入口.jpg"
              alt="龙门石窟景区入口门洞与龙门牌匾"
              width="1200"
              height="1601"
              loading="lazy"
              decoding="async"
            >
            <figcaption>抵达龙门石窟景区入口。旅途实拍。</figcaption>
          </figure>
          <figure class="content-figure">
            <img
              src="/assets/photos/洛阳-龙门伊水河.jpg"
              alt="龙门石窟西山石窟群与伊水河岸"
              width="1200"
              height="1601"
              loading="lazy"
              decoding="async"
            >
            <figcaption>沿伊水步行前往主要石窟区域。旅途实拍。</figcaption>
          </figure>
          <figure class="content-figure">
            <img
              src="/assets/photos/洛阳-龙门奉先寺.jpg"
              alt="龙门石窟奉先寺大佛与登高台阶"
              width="1200"
              height="1601"
              loading="lazy"
              decoding="async"
            >
            <figcaption>奉先寺前的登高台阶，是全程体力消耗最集中的路段。旅途实拍。</figcaption>
          </figure>
        </div>
      </section>
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 4 · 洛邑古城</p>
          <h2>夜游洛邑古城</h2>
        </div>
        <p>傍晚按原计划前往洛邑古城，免费预约；游览结束后继续驾车前往开封。</p>
        <figure class="content-figure portrait">
          <img
            src="/assets/photos/洛阳-洛邑古城.jpg"
            alt="洛邑古城夜间城门与灯笼"
            width="1200"
            height="1605"
            loading="lazy"
            decoding="async"
          >
          <figcaption>洛邑古城夜间城门与灯笼。旅途实拍。</figcaption>
        </figure>
      </section>
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 5 · 开封</p>
          <h2>开封府与清明上河园</h2>
        </div>
        <div class="timeline">
          <article><time>计划</time><div><h3>12:00 开封府，14:00 清明上河园</h3><p>原计划开封府游览2小时，清明上河园安排4小时。</p></div></article>
          <article><time>实际</time><div><h3>开封府约1小时</h3><p>12点左右到达，停车、预约和检票顺利，把主要区域完整走完。建筑观感不错，但个人整体游玩体验一般。</p></div></article>
          <article><time>实际</time><div><h3>清明上河园约2小时</h3><p>14:00到达，从开封府开车约十几分钟，停车场方便。大部分演出有固定时间，本次按现场节奏走走看看。</p></div></article>
          <article><time>21:00</time><div><h3>前往一嗨租车还车</h3><p>还车前给车辆充电约1小时，验车很快，从还车点开车到开封站约20多分钟。</p></div></article>
        </div>
        <figure class="content-figure portrait">
          <img
            src="/assets/photos/开封-开封府入口.jpg"
            alt="开封府入口牌匾与建筑细节"
            width="1200"
            height="1601"
            loading="lazy"
            decoding="async"
          >
          <figcaption>开封府入口牌匾。建筑观感不错，本次游览约1小时。旅途实拍。</figcaption>
        </figure>
        <p>清明上河园当天人流较大，但体力消耗还能接受，园内休息位置较多。这里更适合喜欢古装和沉浸式互动的游客，园内有不少可以互动的NPC，穿古装游览的互动感会更强。</p>
        <p>开封当天的时间分配整体合理，清明上河园的游览时长可以根据演出时间灵活调整。下次仍会沿用本次安排；如果更重视古装互动，可以预留更多时间。</p>
        <figure class="content-figure portrait">
          <img
            src="/assets/photos/开封-夜间屋檐.jpg"
            alt="清明上河园夜间古建屋檐与灯笼"
            width="1200"
            height="1596"
            loading="lazy"
            decoding="async"
          >
          <figcaption>清明上河园夜间古建屋檐与灯笼。穿古装游览的沉浸感更强。旅途实拍。</figcaption>
        </figure>
      </section>
      <section class="content-section">
        <div class="section-heading">
          <p class="section-kicker">Day 5 · 衔接</p>
          <h2>还车到火车站需要留多久</h2>
        </div>
        <p>21:00离开清明上河园前往租车门店。还车流程包括车辆充电约1小时、门店验车和交接，其中验车本身很快。办完还车后，驾车到开封站约需20多分钟。实际安排没有影响后续 K2668 列车。</p>
        <figure class="content-figure">
          <img
            src="/assets/photos/开封-火车站.jpg"
            alt="开封站夜间站房外观"
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
          >
          <figcaption>从租车门店驾车约20多分钟后抵达开封站。旅途实拍。</figcaption>
        </figure>
      </section>
    `
  },
  {
    path: "/nanjing/",
    navLabel: "南京",
    eyebrow: "Day 6—Day 7",
    title: "南京两日行程：明孝陵、中山陵与遇难同胞纪念馆路线",
    description:
      "记录南京站北广场打车取车、明孝陵3号门步行、中山陵临时闭馆、遇难同胞纪念馆预约与南京到宣城自驾的实际经历。",
    h1: "南京：陵园与纪念馆的两日路线",
    lead:
      "11:00抵达南京站后打车取车，15:00从3号门进入明孝陵；赶到中山陵时已临近闭馆。第二天参观遇难同胞纪念馆，18:00驾车前往宣城。",
    updated: "2026-12-13",
    body: `
      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">Day 6 · 到站取车</p><h2>南京站北广场到租车门店</h2></div>
        <p>11:00到达南京站，从北广场出站后打车去租车门店。车程约20分钟，车费14元。当天取车流程本身很快，但一开始不熟悉门店“验车后钥匙放在车旁”的交付方式，在联系工作人员确认时花了不少时间。</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>环节</th><th>实际记录</th><th>执行提示</th></tr></thead>
            <tbody>
              <tr><td>到站与出站</td><td>11:00，南京站北广场</td><td>提前确认取车门店具体地址</td></tr>
              <tr><td>打车去门店</td><td>约20分钟，14元</td><td>带大件行李时比公共交通更省力</td></tr>
              <tr><td>取车</td><td>等待时间很短</td><td>先问清验车、钥匙和交接流程</td></tr>
            </tbody>
          </table>
        </div>
        <figure class="content-figure">
          <img
            src="/assets/photos/南京-站北广场.jpg"
            alt="南京站北广场西公交车站与站房"
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
          >
          <figcaption>
            南京站北广场西侧公交站与站房。本次从北广场出站后打车去租车门店。图片：
            <a href="https://commons.wikimedia.org/wiki/File:%E5%8D%97%E4%BA%AC%E7%AB%99%E5%8C%97%E5%B9%BF%E5%9C%BA%E8%A5%BF%E5%85%AC%E4%BA%A4%E8%BD%A6%E7%AB%99.jpg">西安兵马俑</a>，
            <a href="https://creativecommons.org/licenses/by-sa/4.0">CC BY-SA 4.0</a>，
            Wikimedia Commons；已缩放处理。
          </figcaption>
        </figure>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">Day 6 · 明孝陵</p><h2>从3号门步行进入景区</h2></div>
        <p>15:00到达明孝陵，从3号门进入后使用导航步行前往核心区域，没有乘坐景区交通。当天在明孝陵实际停留约半小时。</p>
        <p>景区内部停车需要提前预约。本次没有预约成功，因此没有把车停进内部停车场，具体停车费用也未能确认。对于自驾游客，停车预约与入园预约要分开准备。</p>
        <figure class="content-figure portrait">
          <img
            src="/assets/photos/南京-明孝陵.jpg"
            alt="明孝陵方城明楼和前方石道"
            width="1279"
            height="1706"
            loading="lazy"
            decoding="async"
          >
          <figcaption>明孝陵方城明楼与前方石道。旅途实拍。</figcaption>
        </figure>
        <div class="note warning-text">
          本次最重要的教训是停车：租车门店当天才提供车牌，而部分景区停车需要提前预约。拿到车牌后再查预约时，可能已经没有合适时段。自驾前应在取车后立即确认景区停车政策。
        </div>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">Day 6 · 中山陵</p><h2>临近闭馆，只在外围停留</h2></div>
        <p>从明孝陵结束后前往中山陵，到达时已经临近闭馆，未能进入核心区域。本次在外部停留约15分钟，没有完整游览，也没有使用景区交通。</p>
        <p>这次没有获得中山陵停车费用、台阶强度和景交车的可靠体验，无法据此给出完整体力判断。照片只能说明建筑外观和现场天气，不代表已经走完全程。</p>
        <figure class="content-figure">
          <img
            src="/assets/photos/南京-中山陵.jpg"
            alt="中山陵博爱坊正面"
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
          >
          <figcaption>中山陵博爱坊。到达时已临近闭馆，本次只在外部短暂停留。旅途实拍。</figcaption>
        </figure>
        <figure class="content-figure portrait">
          <img
            src="/assets/photos/南京-中山陵台阶.jpg"
            alt="中山陵建筑前台阶和游客"
            width="1279"
            height="1706"
            loading="lazy"
            decoding="async"
          >
          <figcaption>中山陵前的台阶与参观人流。本次没有进入核心区域完成全程游览。</figcaption>
        </figure>
        <p>钟山景区内景点之间距离较长，当天没有使用共享单车或其他代步工具，步行会明显增加体力消耗。更合理的安排是为明孝陵与中山陵单独留出一天，并提前完成停车、门票和参观时段规划。</p>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">Day 7 · 纪念馆</p><h2>提前一周预约，现场参观约两小时</h2></div>
        <p>遇难同胞纪念馆提前一周通过微信公众号预约，选择的是下午场。入场需要身份证；安检流程与地铁安检接近，现场会检查违禁物品。</p>
        <p>当天排队和安检约5分钟，实际参观约2小时。馆内部分区域明确禁止拍照，其他区域按现场提示执行。参观路线可以跟随人流前进，馆内需要保持安静。</p>
        <p>这次参观留下了非常沉重的感受。页面的照片只记录建筑和标志，不转述未经核实的展陈细节。</p>
        <figure class="content-figure">
          <img
            src="/assets/photos/南京-纪念馆墙.jpg"
            alt="侵华日军南京大屠杀遇难同胞纪念馆外墙题字"
            width="1600"
            height="1200"
            loading="lazy"
            decoding="async"
          >
          <figcaption>遇难同胞纪念馆外墙。参观时请保持安静，并遵守现场拍照规定。旅途实拍。</figcaption>
        </figure>
        <figure class="content-figure">
          <img
            src="/assets/photos/南京-纪念馆三十万.jpg"
            alt="纪念馆标志墙上的300000数字"
            width="1440"
            height="1080"
            loading="lazy"
            decoding="async"
          >
          <figcaption>纪念馆“300000”标志墙。旅途实拍。</figcaption>
        </figure>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">Day 7 · 南京到宣城</p><h2>18:00出发，约两小时走高速</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>项目</th><th>实际记录</th></tr></thead>
            <tbody>
              <tr><td>出发点</td><td>遇难同胞纪念馆</td></tr>
              <tr><td>出发时间</td><td>18:00</td></tr>
              <tr><td>路线</td><td>高速公路</td></tr>
              <tr><td>导航距离</td><td>146公里</td></tr>
              <tr><td>实际行驶时间</td><td>约2小时，中途未休息</td></tr>
              <tr><td>高速费</td><td>48元；燃油费未单独记录</td></tr>
              <tr><td>驾驶感受</td><td>正常，夜间路段没有明显困难</td></tr>
              <tr><td>到达酒店</td><td>20:30</td></tr>
            </tbody>
          </table>
        </div>
        <p>宣城这次实际上没有安排游玩。住宿价格较低，但室内光线偏暗，是否接受要看个人。更紧凑的做法是到宣城只落脚休息，第二天直接前往黄山，并把黄山游览扩展为两天。</p>
      </section>
    `
  },
  {
    path: "/huangshan/",
    navLabel: "黄山",
    eyebrow: "Day 8—Day 9",
    title: "南京到黄山两日路线：宣城中转、云谷索道上山与玉屏索道下山",
    description:
      "记录宣城住宿中转、黄山景交车、云谷索道上山、始信峰至迎客松路线和玉屏索道下山，并整理大雾、拥挤与费用信息。",
    h1: "南京到黄山：宣城中转与一日登山",
    lead:
      "宣城只住一晚，不再安排敬亭山。Day 8 到达汤口酒店休息，Day 9 06:40前往换乘中心，07:30开始登山，13:00乘玉屏索道下山。",
    updated: "2026-12-13",
    body: `
      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">Day 8 · 宣城中转</p><h2>只住宿一晚，16:00到达汤口</h2></div>
        <p>宣城没有安排游玩，只作为南京到黄山之间的一晚中转。Day 8 从宣城出发前往汤口镇，16:00到达云海艺术精选民宿。</p>
        <div class="table-wrap">
          <table>
            <thead><tr><th>项目</th><th>实际记录</th></tr></thead>
            <tbody>
              <tr><td>到达汤口酒店</td><td>16:00</td></tr>
              <tr><td>停车</td><td>方便，免费</td></tr>
              <tr><td>到换乘中心</td><td>很近，步行前往</td></tr>
              <tr><td>住宿体验</td><td>热水、隔音和照明都很好</td></tr>
              <tr><td>休息安排</td><td>23:00休息；次日06:00起床退房</td></tr>
              <tr><td>早餐</td><td>没有吃早餐</td></tr>
            </tbody>
          </table>
        </div>
        <p>对这条路线来说，把宣城和汤口当成住宿中转比安排景点更合理。酒店离换乘中心近，可以减少第二天清晨的交通不确定性。</p>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">Day 9 · 进山</p><h2>06:40换乘，07:30开始登山</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>环节</th><th>实际记录</th><th>费用</th></tr></thead>
            <tbody>
              <tr><td>06:40到换乘中心</td><td>早上基本不用排队</td><td>—</td></tr>
              <tr><td>景交车到云谷寺</td><td>约30分钟</td><td>38元</td></tr>
              <tr><td>云谷索道</td><td>排队很快</td><td>80元</td></tr>
              <tr><td>07:30开始登山</td><td>大雾天气</td><td>门票95元，使用学生票</td></tr>
              <tr><td>13:00玉屏索道下山</td><td>乘索道返回</td><td>90元</td></tr>
              <tr><td>14:00返回汤口</td><td>从换乘中心回到山下</td><td>—</td></tr>
            </tbody>
          </table>
        </div>
        <p>购票使用学生证和身份证，黄山门票95元。景交车、云谷索道和玉屏索道合计208元，当天黄山相关费用合计约303元。</p>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">Day 9 · 路线</p><h2>云谷上、玉屏下</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>地点</th><th>是否到访</th><th>备注</th></tr></thead>
            <tbody>
              <tr><td>始信峰</td><td>到访</td><td>具体到达时间未记录</td></tr>
              <tr><td>黑虎松</td><td>到访</td><td>具体到达时间未记录</td></tr>
              <tr><td>梦笔生花</td><td>到访</td><td>—</td></tr>
              <tr><td>北海</td><td>到访</td><td>—</td></tr>
              <tr><td>光明顶</td><td>到访</td><td>—</td></tr>
              <tr><td>鳌鱼峰</td><td>到访</td><td>—</td></tr>
              <tr><td>百步云梯</td><td>未去</td><td>本次没有安排</td></tr>
              <tr><td>迎客松</td><td>到访</td><td>热门景点人流较多</td></tr>
              <tr><td>玉屏索道</td><td>到访</td><td>13:00下山</td></tr>
            </tbody>
          </table>
        </div>
        <p>当天大部分时间处于大雾中，热门景点人流密集。整条路线没有出现明显膝盖、脚部或身体不适，主观体力评分约为4分；具体总步行时间和步数没有记录。</p>
        <p>自带两瓶可乐、面包和零食，山上没有另外购买餐饮。途中卫生间和休息点比较容易找到。建议尽量更早出发，07:00左右已经开始明显拥挤；如果遇到好天气或下雪，可以期待与本次完全不同的大雾、云海或雾凇景观。</p>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">黄山实拍</p><h2>大雾中的松林、石阶与山路</h2></div>
        <figure class="content-figure portrait">
          <img src="/assets/photos/黄山-雾中松树.jpg" alt="黄山大雾中的松树" width="1080" height="1440" loading="lazy" decoding="async">
          <figcaption>大雾中的黄山松树。旅途实拍。</figcaption>
        </figure>
        <figure class="content-figure portrait">
          <img src="/assets/photos/黄山-雨中台阶.jpg" alt="游客穿雨衣走在黄山台阶上" width="1080" height="1440" loading="lazy" decoding="async">
          <figcaption>游客穿着雨衣走台阶，画面只记录背影。旅途实拍。</figcaption>
        </figure>
        <figure class="content-figure portrait">
          <img src="/assets/photos/黄山-雾中松林.jpg" alt="雾气中的黄山松林" width="1279" height="1706" loading="lazy" decoding="async">
          <figcaption>雾气中的松林与山路。旅途实拍。</figcaption>
        </figure>
        <figure class="content-figure">
          <img src="/assets/photos/黄山-陡峭石阶.jpg" alt="黄山陡峭石阶与山壁" width="810" height="1080" loading="lazy" decoding="async">
          <figcaption>靠近山壁的陡阶梯。旅途实拍。</figcaption>
        </figure>
        <figure class="content-figure">
          <img src="/assets/photos/黄山-松树与石刻.jpg" alt="黄山松树与路边刻字石头" width="1600" height="1200" loading="lazy" decoding="async">
          <figcaption>松树与路旁刻字石头。旅途实拍。</figcaption>
        </figure>
        <figure class="content-figure portrait">
          <img src="/assets/photos/黄山-路边松鼠.jpg" alt="黄山山路边的松鼠" width="1024" height="1370" loading="lazy" decoding="async">
          <figcaption>山路边的松鼠。请保持距离，不投喂野生动物。旅途实拍。</figcaption>
        </figure>
        <figure class="content-figure portrait">
          <img src="/assets/photos/黄山-雾中步道.jpg" alt="黄山雾气中的步道" width="1080" height="1440" loading="lazy" decoding="async">
          <figcaption>大雾中的步道。旅途实拍。</figcaption>
        </figure>
        <figure class="content-figure portrait">
          <img src="/assets/photos/黄山-松树与栏杆.jpg" alt="黄山松树与步道栏杆" width="1080" height="1440" loading="lazy" decoding="async">
          <figcaption>松树与步道栏杆。旅途实拍。</figcaption>
        </figure>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">Day 9 · 返程</p><h2>16:00离开汤口，20:30到达上饶站</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>项目</th><th>实际记录</th></tr></thead>
            <tbody>
              <tr><td>从汤口出发</td><td>16:00</td></tr>
              <tr><td>路线</td><td>不走高速</td></tr>
              <tr><td>距离和耗时</td><td>约250公里、5小时</td></tr>
              <tr><td>途中休息</td><td>没有吃饭或停车休息</td></tr>
              <tr><td>到达上饶站</td><td>20:30</td></tr>
              <tr><td>还车</td><td>顺利</td></tr>
              <tr><td>等待K511</td><td>距23:59发车约4小时</td></tr>
            </tbody>
          </table>
        </div>
        <p>这段连续驾驶时间较长，且没有中途休息。普通游客应增加服务区停靠和晚餐时间，避免把5小时山路或普通道路驾驶全部放在同一个人身上。</p>
      </section>
    `
  },
  {
    path: "/food/",
    navLabel: "城市美食",
    eyebrow: "店面 · 价格 · 本人评分",
    title: "陕豫苏皖赣10天城市美食：14项店面、人均价格与评分",
    description:
      "汇总西安、开封、南京、黄山和上饶的14项餐饮与零食记录，列明店面、人均价格和本人评分，不引用第三方网络评分。",
    h1: "十天城市美食清单",
    lead:
      "本次共记录14项餐饮与零食，人均合计543.65元。评分来自本人体验，不使用大众点评、地图或其他平台的网络评分。",
    updated: "2026-12-13",
    body: `
      <section class="hero-panel" aria-labelledby="food-summary">
        <div>
          <p class="section-kicker">美食总览</p>
          <h2 id="food-summary">14项记录，5个有餐饮记录的城市</h2>
          <p>洛阳本次没有单独记录餐饮。西安以面食和地方小吃为主，开封记录开封菜，南京包含自助火锅与金陵菜，黄山以徽菜为主，上饶记录江西小炒。</p>
        </div>
        <dl class="metric-grid">
          <div><dt>餐饮记录</dt><dd>14项</dd></div>
          <div><dt>人均合计</dt><dd>543.65元</dd></div>
          <div><dt>评分来源</dt><dd>本人体验</dd></div>
          <div><dt>网络评分</dt><dd>不引用</dd></div>
        </dl>
      </section>

      <section class="content-section city-food-section" id="xian-food" aria-labelledby="xian-food-heading">
        <div class="section-heading">
          <p class="section-kicker">西安</p>
          <h2 id="xian-food-heading">西安餐饮与补给</h2>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>店面或项目</th><th>类型</th><th>人均</th><th>个人评分</th></tr></thead>
            <tbody>
              <tr><td>拾叁潮·梦回大唐</td><td>午餐</td><td>41.33元</td><td><span class="food-rating"><span class="stars">★★★★☆</span> 4/5</span></td></tr>
              <tr><td>原来宝鸡</td><td>陕西面食</td><td>15元</td><td><span class="food-rating"><span class="stars">★★☆☆☆</span> 2/5</span></td></tr>
              <tr><td>崇辉澄城水盆羊肉</td><td>水盆羊肉</td><td>35元</td><td><span class="food-rating"><span class="stars">★★★★★</span> 5/5</span></td></tr>
              <tr><td>南门超市零食</td><td>补给和零食</td><td>40元</td><td><span class="food-rating">— 不评分</span></td></tr>
            </tbody>
          </table>
        </div>
        <p><a href="/xian/">阅读西安两天行程与景点体验</a></p>
      </section>

      <section class="content-section city-food-section" id="luoyang-food" aria-labelledby="luoyang-food-heading">
        <div class="section-heading">
          <p class="section-kicker">洛阳</p>
          <h2 id="luoyang-food-heading">本次没有单独餐饮记录</h2>
        </div>
        <p>洛阳行程以凌晨入住、龙门石窟和洛邑古城为主，现有费用记录中没有能够明确归入洛阳的餐厅。</p>
        <p><a href="/luoyang-kaifeng/">阅读洛阳与开封行程</a></p>
      </section>

      <section class="content-section city-food-section" id="kaifeng-food" aria-labelledby="kaifeng-food-heading">
        <div class="section-heading">
          <p class="section-kicker">开封</p>
          <h2 id="kaifeng-food-heading">开封菜记录</h2>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>店面或项目</th><th>类型</th><th>人均</th><th>个人评分</th></tr></thead>
            <tbody>
              <tr><td>兴盛得·百年开封菜·鲤鱼焙面</td><td>开封菜</td><td>68.66元</td><td><span class="food-rating"><span class="stars">★★★☆☆</span> 3/5</span></td></tr>
            </tbody>
          </table>
        </div>
        <div class="two-column">
          <figure class="content-figure portrait">
            <img src="/assets/photos/美食-洛阳开封多人餐.jpg" alt="洛阳与开封途中记录的多人餐食" width="1279" height="1706" loading="lazy" decoding="async">
            <figcaption>洛阳与开封途中记录的餐食。照片未与具体店面一一对应。旅途实拍。</figcaption>
          </figure>
          <figure class="content-figure">
            <img src="/assets/photos/美食-面条与汤.jpg" alt="旅途中的面条与汤类餐食" width="1280" height="1285" loading="lazy" decoding="async">
            <figcaption>面条与汤类餐食，作为洛阳与开封段的过程记录。旅途实拍。</figcaption>
          </figure>
        </div>
      </section>

      <section class="content-section city-food-section" id="nanjing-food" aria-labelledby="nanjing-food-heading">
        <div class="section-heading">
          <p class="section-kicker">南京</p>
          <h2 id="nanjing-food-heading">火锅与金陵菜</h2>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>店面或项目</th><th>类型</th><th>人均</th><th>个人评分</th></tr></thead>
            <tbody>
              <tr><td>龍歌自助小火锅</td><td>自助小火锅</td><td>60元</td><td><span class="food-rating"><span class="stars">★★★★★</span> 5/5</span></td></tr>
              <tr><td>金陵小馆·老南京菜</td><td>南京菜</td><td>31.66元</td><td><span class="food-rating"><span class="stars">★★☆☆☆</span> 2/5</span></td></tr>
              <tr><td>李记清真馆</td><td>南京清真菜</td><td>35元</td><td><span class="food-rating"><span class="stars">★★★★★</span> 5/5</span></td></tr>
            </tbody>
          </table>
        </div>
        <p class="small">龍歌自助小火锅为连锁品牌，本次已确认门店属于南京。</p>
        <div class="two-column">
          <figure class="content-figure portrait">
            <img src="/assets/photos/美食-南京多人餐.jpg" alt="南京途中记录的多人餐食" width="1279" height="1706" loading="lazy" decoding="async">
            <figcaption>南京途中记录的多人餐食，未与具体店面一一对应。旅途实拍。</figcaption>
          </figure>
          <figure class="content-figure portrait">
            <img src="/assets/photos/美食-南京套餐.jpg" alt="南京途中记录的套餐餐食" width="1279" height="1706" loading="lazy" decoding="async">
            <figcaption>南京途中记录的套餐餐食。旅途实拍。</figcaption>
          </figure>
        </div>
        <p><a href="/nanjing/">阅读南京两日行程</a></p>
      </section>

      <section class="content-section city-food-section" id="huangshan-food" aria-labelledby="huangshan-food-heading">
        <div class="section-heading">
          <p class="section-kicker">黄山</p>
          <h2 id="huangshan-food-heading">汤口与黄山周边餐饮</h2>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>店面或项目</th><th>类型</th><th>人均</th><th>个人评分</th></tr></thead>
            <tbody>
              <tr><td>忠都老街土徽菜</td><td>徽菜</td><td>61元</td><td><span class="food-rating"><span class="stars">★★★★☆</span> 4/5</span></td></tr>
              <tr><td>徽百味食府·地道徽州菜</td><td>徽菜</td><td>38元</td><td><span class="food-rating"><span class="stars">★★★★☆</span> 4/5</span></td></tr>
              <tr><td>黄山肯德基</td><td>快餐</td><td>23元</td><td><span class="food-rating"><span class="stars">★★★★★</span> 5/5</span></td></tr>
              <tr><td>朴食徽菜</td><td>徽菜</td><td>51元</td><td><span class="food-rating"><span class="stars">★★★★☆</span> 4/5</span></td></tr>
              <tr><td>灵山酒酿</td><td>酒酿甜品</td><td>15元</td><td><span class="food-rating"><span class="stars">★★★★☆</span> 4/5</span></td></tr>
            </tbody>
          </table>
        </div>
        <div class="two-column">
          <figure class="content-figure">
            <img src="/assets/photos/美食-黄山徽菜.jpg" alt="黄山周边徽菜餐食" width="1440" height="1082" loading="lazy" decoding="async">
            <figcaption>黄山周边记录的徽菜餐食，未与具体店面一一对应。旅途实拍。</figcaption>
          </figure>
          <figure class="content-figure">
            <img src="/assets/photos/美食-黄山饮品.jpg" alt="黄山周边购买的饮品" width="1280" height="1285" loading="lazy" decoding="async">
            <figcaption>黄山周边购买的饮品。旅途实拍。</figcaption>
          </figure>
        </div>
        <p><a href="/huangshan/">阅读黄山一日登山路线</a></p>
      </section>

      <section class="content-section city-food-section" id="shangrao-food" aria-labelledby="shangrao-food-heading">
        <div class="section-heading">
          <p class="section-kicker">上饶</p>
          <h2 id="shangrao-food-heading">江西小炒</h2>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>店面或项目</th><th>类型</th><th>人均</th><th>个人评分</th></tr></thead>
            <tbody>
              <tr><td>铅山农家菜·江西小炒</td><td>江西菜</td><td>29元</td><td><span class="food-rating"><span class="stars">★★★★★</span> 5/5</span></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">评分说明</p><h2>评分只使用本人体验</h2></div>
        <p>13项餐食已按本人体验给出1—5分；南门超市零食属于补给采购，不参与餐厅评分。评分不使用大众点评、地图或其他平台的网络评分。</p>
        <p><a href="/budget-faq/">查看完整餐饮费用和总预算</a></p>
      </section>
    `
  },
  {
    path: "/transport/",
    navLabel: "交通住宿",
    eyebrow: "火车 · 租车 · 住宿位置",
    title: "陕豫苏皖赣10天交通住宿：火车、租车与酒店位置整理",
    description:
      "整理Z230、K2668、K511三段火车、两段异地租车、西安与南京市内接驳、六晚住宿位置及实际停车体验。",
    h1: "交通与住宿执行清单",
    lead:
      "这段路线依靠三段普速火车和两次异地租车完成。车次与价格是本次历史记录，下一次出行必须在12306和租车平台重新查询。",
    updated: "2026-12-13",
    body: `
      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">铁路</p><h2>火车记录</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>区间</th><th>车次与时刻</th><th>运行时间</th><th>本次人均票价</th></tr></thead>
            <tbody>
              <tr><td>10.30广州北 → 10.31西安</td><td>Z230，11:10—次日08:56</td><td>21小时46分</td><td>261.5元</td></tr>
              <tr><td>11.04开封 → 南京</td><td>K2668，01:37—10:44</td><td>9小时07分</td><td>109元</td></tr>
              <tr><td>11.07上饶 → 11.08广州白云</td><td>K511，23:59—次日14:17</td><td>14小时18分</td><td>185.5—203.5元</td></tr>
            </tbody>
          </table>
        </div>
        <p class="note">车次和时刻仅用于复盘，不能直接作为下一次出行依据。购票前请在铁路12306核验。</p>
      </section>
      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">公路</p><h2>租车记录</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>取车</th><th>还车</th><th>车辆</th><th>记录费用</th></tr></thead>
            <tbody>
              <tr><td>西安钟鼓楼店</td><td>开封集英街店</td><td>吉利星愿</td><td>299元，人均约99.67元</td></tr>
              <tr><td>南京艾尚天地店</td><td>上饶站高铁站店</td><td>吉利星愿</td><td>220元，人均约73.4元</td></tr>
            </tbody>
          </table>
        </div>
        <p class="note">费用未覆盖燃油、过路、停车、异地还车附加费和车辆损耗。文档多次标注“不走高速”，实际耗时会受天气和路况影响。</p>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">市内与公路</p><h2>实际接驳记录</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>路段</th><th>实际方式与耗时</th><th>费用或路况</th></tr></thead>
            <tbody>
              <tr><td>西安站 → 钟鼓楼酒店</td><td>打车约20分钟</td><td>约15元/车</td></tr>
              <tr><td>钟楼 → 永宁门</td><td>地铁2号线约15分钟，再步行约5分钟</td><td>未单独记录</td></tr>
              <tr><td>南京站北广场 → 租车门店</td><td>打车约20分钟</td><td>14元/车</td></tr>
              <tr><td>遇难同胞纪念馆 → 宣城</td><td>18:00出发，约146公里、2小时高速，中途未休息</td><td>高速费48元/车</td></tr>
              <tr><td>宣城 → 黄山汤口</td><td>16:00到达酒店；不走高速</td><td>燃油费未记录</td></tr>
              <tr><td>汤口 → 上饶站</td><td>16:00出发，约250公里、5小时，不走高速且中途未休息</td><td>燃油费和停车费未记录</td></tr>
            </tbody>
          </table>
        </div>
        <p class="note warning-text">最后一段连续驾驶5小时且没有中途休息。普通游客应增加服务区停靠、晚餐和多人轮换驾驶。</p>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">住宿</p><h2>住宿位置</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>地点</th><th>住宿</th><th>本次人均</th><th>实际位置与体验</th></tr></thead>
            <tbody>
              <tr><td>西安</td><td>枫叶酒店（钟鼓楼回民街地铁站店）</td><td>32元</td><td>出门即钟楼，楼下有地铁；入住等待较长，卫生尚可。</td></tr>
              <tr><td>洛阳</td><td>源杉舍民宿酒店（龙门石窟西北服务区店）</td><td>33.4元</td><td>门口有免费停车位，老板提前联系并等待入住。</td></tr>
              <tr><td>开封</td><td>一禾酒店（开封站钟鼓楼广场店）</td><td>25.67元</td><td>位于开封站和钟鼓楼广场附近；本次没有单独记录房内体验。</td></tr>
              <tr><td>南京</td><td>清草酒店（夫子庙水西门大街店）</td><td>27元</td><td>夫子庙水西门大街附近；本次没有单独记录房内体验。</td></tr>
              <tr><td>宣城</td><td>金琪宾馆</td><td>29元</td><td>价格较低，但室内光线偏暗；是否接受取决于个人。</td></tr>
              <tr><td>黄山汤口</td><td>云海艺术精选民宿（黄山南大门换乘中心店）</td><td>34元</td><td>步行到换乘中心很近，停车方便且免费；热水、隔音和照明都很好。</td></tr>
            </tbody>
          </table>
        </div>
        <p class="note">住宿金额为本次三人分摊的历史价格，不代表当前房费。预订前要重新确认入住人数、停车、早餐和退订规则。</p>
      </section>
    `
  },
  {
    path: "/official-info/",
    navLabel: "官方核验",
    eyebrow: "价格 · 预约 · 交通",
    title: "陕豫苏皖赣行程官方信息核验：门票、预约与交通规则",
    description:
      "按2026年12月13日可查官方页面核验西安、洛阳、开封、南京与黄山门票、预约、开放时间和交通规则，并区分历史实付价格。",
    h1: "官方信息核验与历史价格说明",
    lead:
      "本页记录2026年12月13日查阅到的官方规则。行程实际支付价格来自本次订单或费用记录；票价、预约和交通时刻可能调整，出发前必须在官方渠道重新确认。",
    updated: "2026-12-13",
    body: `
      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">使用说明</p><h2>三个概念不要混在一起</h2></div>
        <div class="three-column">
          <article class="info-card"><h3>官方当前规则</h3><p>来自景区、政府部门或官方票务平台，页面核实日期为2026-12-13。</p></article>
          <article class="info-card"><h3>本次实付价格</h3><p>来自2026年10月至11月的实际行程记录，可能使用了学生票或当时活动价格。</p></article>
          <article class="info-card"><h3>历史交通记录</h3><p>车次和运行时间只用于复盘。下一次出行需要在铁路12306按新日期重新查询。</p></article>
        </div>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">景区与博物馆</p><h2>票价和预约核验</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>地点</th><th>官方规则或核对结果</th><th>本次记录</th><th>状态</th><th>官方来源</th></tr></thead>
            <tbody>
              <tr>
                <td>西安城墙</td>
                <td>南门开放时间8:00—22:00；购票与入园证件方式按官方小程序当日公告执行。</td>
                <td>学生票27元；从永宁门进入。</td>
                <td>开放时间已核验；票价与入园方式出发前重查。</td>
                <td><a href="http://www.chinaxiancitywall.com/product.php">西安城墙官网</a></td>
              </tr>
              <tr>
                <td>陕西历史博物馆</td>
                <td>免费不免票，实名预约；本馆9:00—17:30，周一闭馆；页面说明提前5天、每日17:00放票。</td>
                <td>免费；提前5天17:00预约。</td>
                <td>已核验，规则可能随公告调整。</td>
                <td><a href="https://www.sxhm.com/guide/visit.html">参观公告</a></td>
              </tr>
              <tr>
                <td>秦始皇帝陵博物院</td>
                <td>实行实名制预约，官方渠道为博物院官网、官方微信公众号和“兵马俑票务在线”。</td>
                <td>人均60元。</td>
                <td>预约方式已核验；票价以官方票务页为准。</td>
                <td><a href="https://www.bmy.com.cn/">博物院官网</a></td>
              </tr>
              <tr>
                <td>龙门石窟</td>
                <td>全价票90元、半价票45元；11月1日至次年2月底开放8:00—17:00，分时实名预约。</td>
                <td>人均45元。</td>
                <td>已核验。</td>
                <td><a href="https://ftcn.lmsk.cn/">龙门石窟官网</a></td>
              </tr>
              <tr>
                <td>洛邑古城</td>
                <td>景区执行免费实名预约入园；特殊活动可能另行售票。</td>
                <td>免费，已预约。</td>
                <td>免费政策已核验；预约入口以官方账号为准。</td>
                <td><a href="https://people.lyd.com.cn/wenti/20250926115508187/1/hot/">洛阳网官方回复</a></td>
              </tr>
              <tr>
                <td>开封府</td>
                <td>官网列出日间成人票65元、学生票32元；停止入园和夜游时间按季节及公告执行。</td>
                <td>学生票32元。</td>
                <td>票价已核验；开放时段出发前重查。</td>
                <td><a href="http://www.kaifengfu.cn/zhinan/">开封府导览</a></td>
              </tr>
              <tr>
                <td>清明上河园</td>
                <td>官网日间全价票120元、学生半价票60元；实行实名分时预约。</td>
                <td>学生票60元。</td>
                <td>已核验。</td>
                <td><a href="https://www.qingmings.com/service.php">旅游服务与票价</a></td>
              </tr>
              <tr>
                <td>明孝陵</td>
                <td>景区全价70元，符合条件的学生凭有效证件半价；票种和开放范围以钟山风景区售票页为准。</td>
                <td>学生票35元。</td>
                <td>票价已核验；内部停车需另行确认预约。</td>
                <td><a href="https://zschina.nanjing.gov.cn/fjms/fwzn/mpxx/202509/t20250930_5660825.html">钟山风景区服务提示</a></td>
              </tr>
              <tr>
                <td>中山陵</td>
                <td>实名预约免费参观，按预约时段进入；预约入口包括“南京钟山风景区”等官方渠道。</td>
                <td>免费预约；本次临近闭馆未能进入核心区域。</td>
                <td>已核验。</td>
                <td><a href="https://zschina.nanjing.gov.cn/fjms/fwzn/mpxx/202509/t20250930_5660825.html">中山陵预约提示</a></td>
              </tr>
              <tr>
                <td>遇难同胞纪念馆</td>
                <td>提前1—7天通过微信公众号实名分段预约，到馆凭预约证件原件按预约时段入馆。</td>
                <td>提前一周预约，使用身份证。</td>
                <td>已核验。</td>
                <td><a href="https://www.19371213.net/information/notices/202610/t20261008_5921665.html">官方预约问答</a></td>
              </tr>
              <tr>
                <td>黄山风景区</td>
                <td>平旺季全价190元，学生半价95元；云谷索道单程80元、玉屏索道单程90元；景交往返38元。</td>
                <td>门票95元、景交38元、云谷80元、玉屏90元。</td>
                <td>票价已核验；冬游价格及运营时间按季节公告执行。</td>
                <td><a href="https://fzggw.ah.gov.cn/jgsz/wsdw/sfzggwjgjcj/jgjcfx/sxfx/150496391.html">安徽省发改委价格信息</a> · <a href="https://w.huangshan.com.cn/">黄山旅游官方平台</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">交通</p><h2>铁路与租车核验</h2></div>
        <div class="two-column">
          <article class="info-card">
            <h3>铁路12306</h3>
            <p>Z230、K2668、K511的日期、站点和票价属于本次历史记录。车次运行图可能调整，下一次购票必须在12306按实际日期查询。</p>
            <p><a href="https://www.12306.cn/">中国铁路12306官网</a></p>
          </article>
          <article class="info-card">
            <h3>一嗨租车</h3>
            <p>西安至开封、南京至上饶为两次异地还车。车辆、门店、异地还车费和押金按订单与当日政策执行。</p>
            <p><a href="https://www.1hai.cn/">一嗨租车官网</a></p>
          </article>
        </div>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">住宿</p><h2>酒店价格属于历史订单</h2></div>
        <p>六晚住宿的32元、33.4元、25.67元、27元、29元和34元均为本次同行分摊金额。酒店价格会随日期、房型、人数和平台活动变化，不能视为当前报价。</p>
        <p class="note">西安枫叶酒店和洛阳源杉舍已记录位置、停车或入住体验；南京清草酒店与开封一禾酒店没有足够独立体验记录，本页只保留名称、位置和历史人均价。</p>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">核验日期</p><h2>本次官方信息核验范围</h2></div>
        <p>核验日期：2026-12-13。已核验景区开放、预约或票价规则，铁路与租车官方入口。酒店实时价格、景区临时闭馆、索道检修、天气和交通管制不在固定页面结论范围内。</p>
      </section>
    `
  },
  {
    path: "/budget-faq/",
    navLabel: "费用与问答",
    eyebrow: "费用汇总 · 出发前问题",
    title: "陕豫苏皖赣10天费用与常见问题：已知人均预算和预约说明",
    description:
      "整理三人10天行程的住宿、门票、租车、火车、餐饮和已记录交通费用，说明约2054元共同旅行费用及未计入项目。",
    h1: "已知费用与出发前问答",
    lead:
      "本次可核对共同旅行费用约2054元/人，另列出个人或AA用品87.23元。燃油、部分市内交通、其他过路和停车仍未完整记录。",
    updated: "2026-12-13",
    body: `
      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">费用</p><h2>共同旅行费用</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>项目</th><th>人均金额</th><th>说明</th></tr></thead>
            <tbody>
              <tr><td>6晚住宿</td><td>181.07元</td><td>六家酒店或民宿的同行分摊金额</td></tr>
              <tr><td>景点门票</td><td>562元</td><td>包含黄山门票、景交和索道303元</td></tr>
              <tr><td>两段租车</td><td>173.07元</td><td>299元和220元两台车按三人分摊</td></tr>
              <tr><td>三段火车</td><td>565元</td><td>Z230、K2668、K511；返程按中间价194.5元估算</td></tr>
              <tr><td>餐饮与零食</td><td>543.65元</td><td>文档餐饮与新增李记清真馆、灵山酒酿合计，共14项</td></tr>
              <tr><td>南京至宣城高速</td><td>16元</td><td>一车48元，按三人分摊</td></tr>
              <tr><td>南京站打车</td><td>4.67元</td><td>一车14元，按三人分摊</td></tr>
              <tr><td>西安站打车</td><td>5元</td><td>一车约15元，按三人分摊</td></tr>
              <tr><td>西安停车</td><td>3.33元</td><td>陕历博与兵马俑两次停车各5元</td></tr>
              <tr><td>共同费用合计</td><td>约2054元</td><td>未包含燃油、其他市内交通、其他过路停车和购物</td></tr>
            </tbody>
          </table>
        </div>
        <p class="note">这些金额来自本次行程记录。票价、房费、学生优惠和租车附加费都可能变化，不能直接作为下一次出行的最终预算。</p>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">餐饮明细</p><h2>543.65元由哪些项目组成</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>项目</th><th>人均金额</th></tr></thead>
            <tbody>
              <tr><td>南门超市零食</td><td>40元</td></tr>
              <tr><td>拾叁潮·梦回大唐</td><td>41.33元</td></tr>
              <tr><td>原来宝鸡</td><td>15元</td></tr>
              <tr><td>崇辉澄城水盆羊肉</td><td>35元</td></tr>
              <tr><td>兴盛得·百年开封菜·鲤鱼焙面</td><td>68.66元</td></tr>
              <tr><td>龍歌自助小火锅</td><td>60元</td></tr>
              <tr><td>忠都老街土徽菜</td><td>61元</td></tr>
              <tr><td>徽百味食府·地道徽州菜</td><td>38元</td></tr>
              <tr><td>黄山肯德基</td><td>23元</td></tr>
              <tr><td>朴食徽菜</td><td>51元</td></tr>
              <tr><td>铅山农家菜·江西小炒</td><td>29元</td></tr>
              <tr><td>金陵小馆·老南京菜</td><td>31.66元</td></tr>
              <tr><td>李记清真馆</td><td>35元</td></tr>
              <tr><td>灵山酒酿</td><td>15元</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">个人与AA用品</p><h2>不计入共同旅行费用</h2></div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>项目</th><th>分摊金额</th></tr></thead>
            <tbody>
              <tr><td>润唇膏</td><td>5.7元</td></tr>
              <tr><td>一次性袜子</td><td>10.86元</td></tr>
              <tr><td>一次性内裤</td><td>18.71元</td></tr>
              <tr><td>松田糖巢超市用品</td><td>51.96元</td></tr>
              <tr><td>合计</td><td>87.23元</td></tr>
            </tbody>
          </table>
        </div>
        <p>把个人用品计入后，本次已记账总支出约为2141元/人。该数字仍不是最终总额。</p>
      </section>

      <section class="content-section">
        <div class="section-heading"><p class="section-kicker">预算边界</p><h2>仍未记录的项目</h2></div>
        <ul class="check-list">
          <li>两段租车的燃油费，以及未单独记录的过路费</li>
          <li>部分城市地铁、公交和打车费用</li>
          <li>除西安两次停车外的景区停车费</li>
          <li>行李寄存、讲解、临时改签和购物费用</li>
        </ul>
        <p class="note">页面将共同旅行费用和个人用品分开列示，方便判断哪些支出适用于所有同行人。</p>
      </section>
    `,
    faq: [
      {
        question: "10天走完西安、洛阳、开封、南京和黄山会不会太赶？",
        answer: "<p>这条路线强度很高，包含两次夜间驾车、两段夜车和连续早起。能完成不等于适合所有人，普通游客更适合增加两到三天缓冲。</p>"
      },
      {
        question: "没有学生证还能按预算走吗？",
        answer: "<p>可以，但门票预算需要提高。文档中的部分景区记录了学生优惠，具体资格和价格必须以景区当天的官方政策为准。</p>"
      },
      {
        question: "热门博物馆需要提前多久预约？",
        answer: "<p>不同场馆规则不同。陕西历史博物馆和遇难同胞纪念馆都需要提前关注官方预约渠道，确认放票时间、实名信息和闭馆日。</p>"
      },
      {
        question: "这条路线必须租车吗？",
        answer: "<p>本次执行方案使用了两段租车，但铁路和公共交通也可以重新组合。自驾的价值是提高景点间移动效率，代价是驾驶疲劳、停车和附加费用。</p>"
      },
      {
        question: "黄山一天上下山现实吗？",
        answer: "<p>本次记录采用云谷索道上山、玉屏索道下山，仍需数小时步行。是否可行取决于体力、天气、排队和索道运行情况，出发前应准备替代路线。</p>"
      },
      {
        question: "夜间接续最需要注意什么？",
        answer: "<p>需要预留还车、进站、取房和休息时间，并准备延误预案。若只有一名驾驶者，不建议复制后半夜长途驾驶安排。</p>"
      }
    ]
  }
];
