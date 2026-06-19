# Squad Map Out

本项目合并了两个本地静态功能：

- 抢载具工具
- 地图猜点和迫击炮计算器
- 准星工具

## 启动

双击运行：

```text
打开全部.bat
```

也可以分别打开：

```text
打开抢载具.bat
打开地图计算.bat
打开准星工具.bat
```

或在 PowerShell 中运行：

```powershell
powershell -ExecutionPolicy Bypass -File F:\FProgram\SquadMapOut\start.ps1
```

然后打开：

```text
http://127.0.0.1:8780/
```

## 停止

双击运行：

```text
停止服务.bat
```

或运行：

```powershell
powershell -ExecutionPolicy Bypass -File F:\FProgram\SquadMapOut\stop.ps1
```

## 端口

- `8780`: 合并入口
- `8781`: 地图猜点和迫击炮计算器
- `8782`: 抢载具工具

准星工具是桌面 Python/Tk 程序，通过 `apps\crosshair\run_crosshair.bat` 启动，不走浏览器端口。
