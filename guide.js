// Shared, offline quick reference. The parent toolbar owns the button for embedded tools.
;(()=>{
  const page=document.currentScript.dataset.page
  if(page!=='index'&&window!==parent)return
  const tools={
    "slash": [
      "刀光拉直",
      "把弯曲的刀光展开成水平条带，方便沿模型 UV 贴图。",
      "拖入原图，从刀光一端沿亮芯点到另一端，转弯处多放几个锚点。",
      "拖动锚点和两侧手柄，让中心线顺着刀光走。边缘被切掉时，增大「宽度倍率」。",
      "想保留整条画面就下载拉直 PNG。要透明刀光，调「提取阈值」后点「提取刀光」，再下载提取 PNG。",
      "条带局部翻折时，先检查描点顺序，右键删掉挤在一起的锚点。"
    ],
    "magic-circle": [
      "圆形法阵提取",
      "把斜视的圆形法阵展平，分离线条和背景。",
      "拖入截图，沿同一条外环分散点 5～10 个锚点，尽量覆盖一整圈。",
      "开「自动贴合外环边缘」，拖点校准椭圆。看展平预览，再调「检出阈值」和「边缘收紧」。",
      "需要透明线稿就下载法阵 PNG。想自己清理背景，下载展平平面 PNG。",
      "细线丢失时降低检出阈值。深色图案可开「暗线检测」。被角色完全挡住的纹样需要手动补画。"
    ],
    "sprites": [
      "精灵图生成",
      "把多张图拼成一张序列帧贴图，也能从视频抽帧。",
      "在「图片合并」里导入多张图，拖动缩略图排序。用视频时切到「视频提取」，设帧率后开始提取，再点「生成精灵图」。",
      "图片合并时设好行列、单帧或整图尺寸。比如 16 帧排 4 行 4 列，每帧 256 × 256，整图就是 1024 × 1024。",
      "选背景和图片适配，播放检查顺序，再导出 PNG。图片按从左到右、从上到下排列。",
      "在粒子系统里，X 对应列数，Y 对应行数。若结尾闪空帧，检查空余格子或选择「重复末帧」。"
    ],
    "mask-tool": [
      "一键遮罩",
      "从图片提取黑白区域或轮廓，用来控制溶解、透明度和发光范围。",
      "上传图片。透明素材先试「Alpha通道」，黑底亮纹先试「亮度」。",
      "选「黑白遮罩」调二值化阈值和羽化。只要轮廓就选「查找边缘」，再调检测阈值和边缘强度。",
      "点「生成结果」检查预览，再下载结果图片。材质读取 A 通道时，勾选「输出到Alpha通道」。",
      "白色区域和目标相反时用反转。轮廓杂点多时，先稍微增加预平滑。"
    ],
    "impact": [
      "黑白闪 / 双色闪",
      "每帧都有自己的底图和效果栈。先做一帧，再复制并调整下一帧。",
      "选中底部目标帧，点「导入本帧 / 序列」或「示例」。想从零开始，可新建空白帧。",
      "选风格预设或逐层添加效果。效果从上到下处理，拖动换序会改变画面。试试「蓝电掠影」里的刀刃反光与十字星。",
      "调整停留和 FPS，按空格预览。可导出当前帧 PNG、序列帧 ZIP 或拼图 PNG。",
      "只想看几层？按住 Shift 连选或 Ctrl 逐层加选，再点「独显选中」或任一选中层的眼睛。独显只影响预览，导出仍按完整效果栈的启用状态处理。",
      [
        ["多层独显与改名","多选后，取消任一选中层的勾选会隐藏所有选中层，重新勾选则一起显示。隐藏会影响导出，Ctrl+Z 可一次撤销。单独点眼睛可逐层加入或移出独显。点击组名选中整组后也能独显。再次点击「退出独显」或按 Esc 恢复完整预览。双击层名、按 F2 或点「改名」修改名称。"],
        ["自定义贴图层","点「＋ 贴图」新建空白层，按 Ctrl+V 粘贴图片，或在右侧选图。选中已有贴图层粘贴可替换图片。按 Delete 删除选中的一层或多层，Ctrl+Z 撤销。新贴图默认追加到效果栈最下方、所有组之外。选中普通效果时直接粘贴图片也会新建贴图层，不替换底图。在右侧点「移动贴图」后拖动，按 Esc 结束。可适配画布、旋转、镜像或替换图片，替换保留参数。"],
        ["贴图自由变换","选中有图片的贴图层，点击右侧「自由变换」。也可用 Ctrl+T，部分浏览器会优先打开新标签页。拖框内移动，拖四角等比缩放，拖边中点调宽高，拖圆柄旋转。按住 Shift 拖角自由拉伸、旋转时吸附到 15°。Alt 从中心缩放。控制点超出视野时，点「显示全框」调整视图。Enter 或双击确认，Esc 取消。点其他面板会确认，Ctrl+Z 可撤销整次变换。"],
        ["贴图着色与保存","透明 PNG 默认保留透明度。黑底光效可选黑底转透明，灰度图可配合亮度遮罩和纯色，或用渐变映射。噪波可控制溶解与 UV 扰动。贴图支持局部遮罩、本层后处理和跨帧复制。保存预设和工程会包含使用的贴图，分享前请确认素材可分享。"],
        ["琥珀星闪","在彩色冲击中选择琥珀星闪，点击示例可查看方形构图。展开效果组可分别调整线束、墨环、星核、星芒和琥珀染色。尖头速度线可勾选尖端朝外来改变收尖方向。爆点柔光的光芯半径可控制中心实色区域，设为零恢复原有衰减。"],
        ["按分类找效果","风格预设可切换全部或五个分类，切换分类不会改动画面和帧序列。效果栈的添加菜单按用途分组，本层后处理仅列出可用项。实际渲染顺序仍由效果栈决定。"],
        ["弧形排线与旋涡笔触","从「添加」的线条纹理分类直接加入。弧形排线控制线长、线宽和弯曲角度。旋涡笔触可调整旋臂数量、宽度和收束，收束越高，笔触起点越靠近中心。开启顺势飞白后，副笔触沿主笔的弧度收尖，飞白集中在边缘。关闭可恢复上一版画法。旧版弧形排线可在笔触形状中切换到双尖等新画法。"],
        ["星芒与回旋预设","在风格预设的「星芒回旋」分类中选择冷辉星震、反相星痕、回旋飞白或极昼震纹。使用示例可查看纯黑宽幅底图的效果。展开组后，可单独复制或调整星核、弧线和震环。"],
        ["旋涡、旋转模糊、轮廓与辉光","从效果栈添加时，处理它上方的合成画面。只想处理某个造型、排线或速度线时，在该层的本层后处理里添加。旋涡改变形状，旋转模糊产生弧形拖影。描边可按亮度或透明度提取，透明度适合独立造型。辉光可分别控制亮度阈值、范围和染色。"],
        ["调整星臂、震环和弧形排线","十字星可分别调整水平、垂直臂长和内弧。震荡环可分别调整内外缘尖刺和整体起伏。排线类型切到弧形后，半径决定位置，分布宽度控制覆盖范围，径向偏移让笔触向内或向外倾斜。"],
        ["预设里的效果组","连续且用途相近的效果会自动归组。例如「枪口爆闪」的尖头速度线。组名前的复选框可隐藏整组，再次显示时保留原先关闭的子层。点组名右侧的眼睛只预览组内已启用的层，再点眼睛恢复。折叠时也能操作。双击组名或选中组后按 F2 改名。悬停查看全名。桌面端可拖动效果栈右边缘调整宽度，浏览器会记住设置。双击边缘恢复默认。"],
        ["打组与解组","点第一层，按住 Shift 点最后一层，按 Ctrl+G 打组。只允许连续且未分组的图层，避免自动换序。点箭头折叠或展开，双击组名改名。选中组内一层，按 Ctrl+Shift+G 解组。"],
        ["涂抹局部遮罩","在右侧「作用范围」选「仅涂抹区」或「保护涂抹区」，也可点「涂抹遮罩」。在中间画面按住左键画，右键擦除。青色为选区。前者只在选区内生效，没有笔迹时该层不显示。后者只在选区外生效。"],
        ["软边、撤销与共享选区","画笔和橡皮擦都能调直径、不透明度和硬度。降低硬度可柔化边缘，抬笔后再画会叠加。Ctrl+Z 撤销、Ctrl+Y 重做笔画，保留独显。按 Esc 先完成绘制，再按一次退出独显。同一帧共用选区，清空会影响使用它的所有层。"],
        ["一起移动多个中心","在效果栈多选图层或点击组名，再点预览上方的「拖动选中中心」。在画布任意位置拖动，所有可移动中心保持间距，任一中心碰到边界时会限制整组位移。无中心的层会跳过。实际移动后，移动的层会取消全局联动。Ctrl+Z 可撤销整次拖动，Esc 完成。"],
        ["复制效果与调整中心","用「从预设取单层」把效果加到当前帧，或按 Ctrl+Alt+C 复制本层，切到目标帧按 Ctrl+Alt+V 粘贴。需要单独移动爆点时，取消「跟随全局中心」再拖动本层中心。"],
        ["批量应用与保存","在底部帧条用 Shift 连选或 Ctrl 多选，再从「更多操作」选「当前栈应用到选中帧」。想保留底图和多帧进度，选「保存工程」。只需复用效果参数时点「存预设」。"]
      ]
    ],
    "optimize": [
      "贴图空间优化",
      "裁掉透明或黑色空白，在目标尺寸里尽量放大有效图案。",
      "混合导入时选「自动识别」。每张图只要有像素不完全透明，就按 Alpha 裁剪，否则按亮度裁剪并保留黑底。",
      "设置宽高，例如 256 × 512。调识别阈值和空间填充率，观察青框有没有切掉外发光。",
      "连播检查中心和大小。单张点「当前 PNG」，整组点「全部 ZIP」。",
      "动画优先用「统一裁剪」并保持原始中心，避免逐帧放大导致主体忽大忽小。手动选择「Alpha 透明度」或「亮度 · 保留黑底」会应用到整批图片。"
    ],
    "flow": [
      "FlowMap 绘制",
      "画出贴图各处的流动方向和强弱。左边改流向，右边看底图怎么动。",
      "先试「螺旋曲线」。拖白色锚点改变路径，选中后拖两侧手柄调弧度。自己画时先清空流向，再单击加点。",
      "手绘可选「自由画笔 → 方向」，沿流向拖动。转弯发抖就调高防抖和方向平滑，用起点、终点渐隐让两端淡出。",
      "点「导出 FlowMap」保存 RG 数据图。R 向右，G 向上，静止值约为 128、128。Unity 导入时关闭 sRGB。",
      "修旧图用「读取流向图」和「一键整体平滑」。画笔作用在曲线下方，想用橡皮擦曲线，先合并到画笔层。",
      "滚轮调半径，右键擦除笔迹或删除锚点。空格暂停。Ctrl + Z 撤销，Ctrl + Y 重做。最多保留 60 步，栅格历史上限 128 MiB。局部笔画通常能保留更多步，整图操作会占用更多空间。导出预览帧只保存当前画面。"
    ],
    "color": [
      "贴图换色",
      "保留贴图细节和透明度，给整张图或局部换色。",
      "导入贴图，点击预览画面选中一套方案。要按亮暗分色，添加「渐变映射」并选渐变预设。",
      "局部换色可以选「调整画笔」，涂出范围，再调色相、饱和度和明度。用「查看遮罩」检查边缘。",
      "切到黑底或 Additive 看效果，再导出 PNG。多张图共用方案时，用「批量 ZIP」选择输出组合。",
      "想做冰蓝过渡到金色，可以从「冰蓝转金」开始。背景、材质和增益只影响预览。",
      "默认 B 画笔、E 橡皮，右键擦除，滚轮调半径。可在「快捷键」里改键，设置只保存在当前浏览器。"
    ],
    "shader": [
      "Shader 实验室",
      "让主贴图、颜色层和扭曲图一起运动，预览再烘焙成贴图。",
      "把灰度素材拖到左侧主贴图，再给颜色层导入彩色图片或设置渐变。拖动同组图层改变顺序。",
      "改平铺和流速，点「＋ 扭曲」导入 RG 图。在「扭曲对象」里选仅主贴图、颜色层或两者。",
      "暂停选定画面后导出 PNG。要做动画，设单帧尺寸、时长和行列数，再点「导出序列图集」。",
      "建议先从很小的横向、纵向扰动量开始。只想让颜色流动时，保持主图不动，单独调整颜色层的流速。",
      "拖动画布改偏移，滚轮缩放 UV，Shift + 拖动旋转。可用「Unity 参数」查看当前层设置。"
    ]
  }
  const generators=[
    [
      "半调",
      "用网点大小的变化做漫画阴影和渐隐。",
      "选择点的形状，设置行数、列数和交错排列。",
      "调渐变方向及起止位置，再调最小、最大直径。",
      "网点粘成一片时，先减小最大直径，再微调边缘羽化。"
    ],
    [
      "水晶",
      "生成有明暗切面的晶体纹理。",
      "调尺度、边数和抖动，先确定晶体的大小与规整度。",
      "改变光照角度，再用棱线宽度和深度突出切面。",
      "要铺满模型，打开四方连续，再用平铺预览检查四边。"
    ],
    [
      "闪电",
      "制作雷击、可平铺电弧与带镂空的分叉。",
      "选「卡通雷霆」做竖向雷击，用转折增粗和尖刺长度塑形。选「飘带电弧」做横向连续电流，用局部收束拉开粗细差。",
      "用路径模式切换横竖。开启分叉回接后，用分叉角度控制开口大小，用分叉偏斜调整最宽处的位置。",
      "先关辉光看轮廓。二方连续用于首尾衔接，关闭后可调长度与两端收尖。「沿线收尖」先试 0.35，调断口密度和收尖长度，再用噪波变化移动断口。旧工程默认「原噪波」。重置本模块可恢复当前新风格的预设。"
    ],
    [
      "烟雾",
      "制作写实烟团或卡通烟团。",
      "卡通烟选「灰尘团」，调「贴地展开」让烟团向两侧铺开。调低可收回团状，再用竖直拉伸和上升倾斜调整方向。",
      "写实烟选「轻薄白雾」铺底，选「聚芯暗烟」突出中心。用中心聚集控制烟芯大小，外围薄雾控制边缘浓度。",
      "卡通烟可用边缘羽化、色阶和内部层次调整明暗。双色模式可分别设置亮部和暗部。"
    ],
    [
      "光束",
      "制作激光、星芒、柔光散射或扇形光束。",
      "在「光束造型」中选「扇形光束」，先用起点形状、展开半角和延伸长度定轮廓。",
      "调边缘硬度控制两侧虚实。用衰减起点决定从哪里变暗，再调径向衰减控制变暗速度。",
      "想做直线激光，切回常规并打开激光模式，分别调光芯和外发光。"
    ],
    [
      "渐变",
      "制作线性或径向的明暗过渡，适合作为遮罩。",
      "用尺寸和对比度确定过渡范围，再选择镜像或径向。",
      "要做扫描边缘，打开「实边显现」，调边缘宽度、柔化和光晕。",
      "想从相反方向显现，试试反向。重复次数越多，明暗带越密。"
    ],
    [
      "星芒",
      "制作闪光点、碰撞高光和星形光晕。",
      "先调光线数、光线长度和核心大小，确定轮廓。",
      "调光线柔边、内角圆化和光晕，再给长度加少量随机。",
      "要做对称四角星，先用 4 条光线、1 层，把随机和旋转抖动调低。"
    ],
    [
      "条带",
      "制作流动能量带或弯曲拖尾。",
      "先用条带数量和宽度分出主体，再调频率和扭曲。",
      "调相位改变波形位置，用缺口大小、缺口相位控制断续。",
      "整段拖尾可用两端收尖。循环 UV 素材建议开启二方连续并检查接缝。"
    ],
    [
      "三日月",
      "制作弧形刀光、月牙和缺口圆环。",
      "调半径和内圆半径确定弧宽，再调圆心偏移和缺口角度。",
      "用收尖急缓和内缘羽化控制尖端，再调泛光半径和强度。",
      "轮廓发虚时先把泛光调低，对照黑底看清弧线再加回去。"
    ],
    [
      "地裂",
      "制作放射、环形或横向地裂，输出遮罩、边缘高光或完整材质。",
      "选「熔光震裂」做放射冲击，「环形碎岩」做大块龟裂。「横向地裂」中选横向折面或竖向棘刺，也可分别切换线型和方向。",
      "折面可调上缘高度、下缘深度和主峰偏移；棘刺先调「主干弯折」和「转折数量」确定走向，用「粗细变化」拉开宽窄，再用「局部收窄」压细局部。尖刺间距、长度和刺根宽度可另调。遮罩模式下关闭辉光可保留硬边。",
      "底部 PNG 按钮始终导出方图。长条按钮居中裁切全部可见图层，尖刺较长时选 4:1 或 1:4，避免裁掉边缘。"
    ],
    [
      "图片图层",
      "把外部图片和生成的纹理叠到同一张画布上。",
      "点「导入图片」，在右侧选中对应图层，按需要保持宽高比。",
      "用重复 X / Y 设置平铺次数。黑底亮纹想变成透明素材，可以试「亮度转透明」。",
      "用上移、下移和混合方式改变叠加关系。上方预览背景不会替你去掉图片里的黑色。"
    ]
  ]
  const guides={...tools, ...{
    "studio": [
      "纹光工作台",
      "选生成器做一张贴图，也能导入已有素材，在多个图层上组合效果。",
      "在画布下方选生成器，右侧调「生成参数」。切换生成器会替换选中层的内容，要叠加时先点「＋ 新层」。",
      "在「图层与变换」里调位置、大小和不透明度。要统一改亮度或对比度，切到「全局后期」。",
      "下方选择输出尺寸和背景再导出 PNG。想继续编辑，用「存工程」保存可重新打开的文件。",
      "上方的分辨率和背景只控制预览。需要透明底时，在底部选择「透明 PNG」。",
      "滚轮缩放，拖动画布平移，双击复位。Ctrl + Z 撤销，Ctrl + Y 重做。"
    ],
    "noise": [
      "普通噪波",
      "生成可平铺的灰度纹理，用于溶解、透明遮罩或细节扰动。",
      "从上方缩略图或「效果预设」开始。调「尺度 X / Y」改变纹理大小，关闭 XY 联动可单独拉长一个方向。",
      "做循环贴图，选「四方连续」，再点画布上方的「平铺」检查接缝。用黑场和白场控制黑白区域的比例。",
      "静态图从底部导出。动画先调流动和循环秒数，点「播放」确认，再选择网格导出图集。",
      "做溶解图可开「溶解测试」拖动进度。测试画面不会写入 PNG。需要水平和垂直各用一套纹理时，切到 RG 双通道。"
    ],
    "rg": [
      "RG 双通道噪波",
      "在一张图里分别保存水平和垂直扰动。R 控制横向，G 控制纵向。",
      "分别点「编辑 R」和「编辑 G」，设置各自的噪波与种子。想做同样尺度的两套纹理，点「同步参数」再随机两组。",
      "切换「RG 网格」和「灰度网格」比较变形。前者分开用两个通道，后者横纵都取 R。调预览扰动量后试「RG 刀光预览」。",
      "点「导出 RG PNG」。只输出当前噪波层，B 为 0、A 为 1。网格和预览扰动量都不会写入贴图。",
      "Unity 中关闭 sRGB，按 RG × 2 − 1 解码。若材质只取 R，调整 G 不会改变结果。"
    ]
  }}
  generators.forEach(([name,intro,first,second,tip],i)=>{
    guides['g'+i]=[name,intro,first,second,'在底部选择尺寸和输出格式，点「导出 PNG」。要保留参数供下次调整，点顶部的「存工程」。',tip,
      '切换生成器会替换选中层。想保留原来的效果，先点「＋ 新层」。']
  })
  const byId = id => document.getElementById(id)
  const studio = page === 'index'
  const sheet = document.createElement('style')
  sheet.textContent = `
    button.fx-guide-open, #kitNav button.fx-guide-open {
      flex:none; display:inline-flex; align-items:center; justify-content:center; gap:6px;
      color:#bcebe2; border:1px solid #395954; border-radius:7px; background:#1a3033;
      font:500 13px/18px "Segoe UI","Microsoft YaHei",sans-serif; padding:6px 10px;
      white-space:nowrap; height:auto; min-width:0; width:auto; cursor:pointer;
    }
    .fx-guide-open svg{width:16px;height:16px;display:block}
    button.fx-guide-open:hover,#kitNav button.fx-guide-open:hover{background:#204443;border-color:#6fcbb8}
    .fx-guide-open:focus-visible,#fxGuide :focus-visible{outline:2px solid #83e4cf;outline-offset:3px}
    #fxGuide{box-sizing:border-box;position:fixed;inset:0;margin:auto;max-width:calc(100vw - 24px);
      width:530px;height:fit-content;max-height:88dvh;padding:0;border:1px solid #374856;
      color:#e9f0fa;background:#181f29;border-radius:15px;box-shadow:0 20px 85px #0008;
      text-align:left;overflow:hidden;font:14px/1.65 "Segoe UI","Microsoft YaHei",sans-serif;color-scheme:dark}
    #fxGuide:not([open]){display:none}
    #fxGuide[open]{display:flex;flex-direction:column}
    #fxGuide::backdrop{background:#05090ec7}
    #fxGuide *{box-sizing:border-box;letter-spacing:normal}
    #fxGuide .fg-bar{display:flex;align-items:center;gap:9px;padding:14px 19px;border-bottom:1px solid #313e4e;background:#1d2632}
    #fxGuide .fg-bar span{font-weight:600;white-space:nowrap;color:#89e7d3}
    #fxGuide select,#fxGuide button{font:inherit;line-height:20px;margin:0;cursor:pointer;border:1px solid #384859;min-width:0;
        border-radius:7px;background:#131a23;color:#e5edf5;padding:6px 9px;height:34px}
    #fxGuide select{flex:1;max-width:225px;width:100%}
    #fxGuide button{margin-left:auto;width:34px;flex:none;background:transparent;color:#afbdce;font-size:21px;display:grid;place-content:center}
    #fxGuide button:hover{color:#fff;background:#303c48}
    #fxGuide .fg-body{padding:20px 23px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
    #fxGuide h2{color:#f6fbff;margin:0 0 4px;font-size:21px;font-weight:650;line-height:1.4}
    #fxGuide p{font:inherit;color:#a7bbcf;margin:0}
    #fxGuide ol{list-style:none;display:grid;gap:13px;margin:19px 0;padding:0;counter-reset:fg-step}
    #fxGuide li{display:grid;grid-template-columns:25px 1fr;align-items:start;gap:11px;counter-increment:fg-step;color:#e1e9f4;font:inherit}
    #fxGuide li::before{content:counter(fg-step);display:grid;place-items:center;border:1px solid #305753;
        background:#1b3738;color:#86e6ce;font-weight:600;height:23px;border-radius:7px;font-size:13px}
    #fxGuide .fg-tip{background:#121a23;color:#c0d2e4;padding:12px 14px;border-radius:8px;font-size:13px}
    #fxGuide .fg-tip b{color:#85ddcc;margin-right:9px}
    #fxGuide .fg-help details{border-top:1px solid #354452;padding:9px 0}
    #fxGuide .fg-help summary{cursor:pointer;color:#89e7d3;font-weight:600}
    #fxGuide .fg-help details div{margin-top:6px;color:#d0dbea}
    #fxGuide .fg-extra{font-size:12px;margin-top:12px}
    @media(max-width:1100px){button.fx-guide-open,#kitNav button.fx-guide-open{padding:6px 7px;gap:4px}
      button.fx-guide-open span{display:none}#kitNav button.fx-guide-open span{display:inline}}
    @media(max-width:600px){#fxGuide .fg-bar{padding:11px 13px}#fxGuide .fg-body{padding:16px}#fxGuide{font-size:13px}}
  `
  document.head.append(sheet)
  const dialog = document.createElement('dialog')
  dialog.id = 'fxGuide'
  dialog.setAttribute('aria-labelledby','fgTitle')
  dialog.innerHTML = `
    <div class="fg-bar"><span>使用说明</span>
      <select aria-label="查看其他说明"></select>
      <button type="button" autofocus aria-label="关闭说明" title="关闭说明 (Esc)">×</button>
    </div>
    <div class="fg-body">
      <h2 id="fgTitle"></h2><p></p>
      <ol><li></li><li></li><li></li></ol>
      <div class="fg-tip"><b>小提示</b><span></span></div>
      <p class="fg-extra"></p>
    </div>`
  document.body.append(dialog)
  const picker = dialog.querySelector('select')
  const body = dialog.querySelector('.fg-body')
  function group(title,keys){
    const section = document.createElement('optgroup')
    section.label = title
    for(const k of keys) section.append(new Option(guides[k][0], k))
    picker.append(section)
  }
  group('工作台与生成器', ['studio', ...generators.map((_,i)=>'g'+i), 'noise','rg'])
  group('工具箱', Object.keys(tools))
  function showTopic(key){
    if(!Object.hasOwn(guides,key)) key='studio'
    const [title,intro,step1,step2,step3,tip,extra] = guides[key]
    picker.value = key
    byId('fgTitle').textContent = title
    body.querySelector('p').textContent = intro
    body.querySelectorAll('li').forEach((li,i)=>li.textContent=[step1,step2,step3][i])
    body.querySelector('.fg-tip span').textContent = tip
    const foot = body.querySelector('.fg-extra')
    body.querySelector('.fg-help')?.remove()
    if(Array.isArray(extra)){
      const help=document.createElement('div')
      help.className='fg-help'
      for(const [label,text] of extra){
        const section=document.createElement('details')
        const heading=document.createElement('summary'),description=document.createElement('div')
        heading.textContent=label
        description.textContent=text
        section.append(heading,description)
        help.append(section)
      }
      foot.before(help)
    }
    foot.textContent = typeof extra==='string'?extra:''
    foot.hidden = !foot.textContent
    body.scrollTop = 0
  }
  picker.onchange = ()=>showTopic(picker.value)
  dialog.querySelector('button').onclick = ()=>dialog.close()
  dialog.addEventListener('click', e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  })
  // Let the browser handle Escape and Tab while keeping tool shortcuts inactive.
  for(const event of ['keydown','keyup','paste'])window.addEventListener(event,e=>{
    if(dialog.open)e.stopImmediatePropagation()
  },true)
  function button(topic){
    const btn=document.createElement('button')
    btn.className='fx-guide-open'
    btn.type='button'
    btn.title='使用说明'
    btn.setAttribute('aria-label','使用说明')
    btn.setAttribute('aria-haspopup','dialog')
    btn.setAttribute('aria-controls','fxGuide')
    btn.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1Zm0 0v14"/></svg><span>使用说明</span>`
    btn.onclick=()=>{showTopic(topic());dialog.showModal()}
    return btn
  }
  if(studio){
    byId('kitOpen').after(button(()=>{
      const type = typeof L==='function' ? L()?.t : null
      return type===11 ? (isRG()?'rg':'noise') : 'g'+type
    }))
    byId('kitCanvas').before(button(()=>{
      const src=byId('kitDialog').querySelector('iframe:not([hidden])')?.getAttribute('src')
      return src?.split('.html')[0]
    }))
  }else{
    document.querySelector('header')?.append(button(()=>page))
  }
})()

