# Assets获取

::: tip
在进行该步骤之前，请确保你已经获取到了对应版本信息。如果没有，请参见```Minecraft本体```下的```版本信息获取```。
:::
在获取对应版本信息后，找到```"assetindex"```字段下的```"url"```字段，将其中的```piston-meta.mojang.com```替换为```ymclapi.imucraft.org```发送GET请求，获得对应的下载地址，此处以```17.json```为例。

``` GET
https://ymclapi.imucraft.org/v1/packages/7539055a29f7fe83d630a51a8bbbd132ede6af75/17.json
```
返回信息如下：
``` 17.json
{
    "objects": {
        "icons/icon_128x128.png": {
            "hash": "b62ca8ec10d07e6bf5ac8dae0c8c1d2e6a1e3356",
            "size": 9101
        },
        "icons/icon_16x16.png": {
            "hash": "5ff04807c356f1beed0b86ccf659b44b9983e3fa",
            "size": 781
        },
        "icons/icon_256x256.png": {
            "hash": "8030dd9dc315c0381d52c4782ea36c6baf6e8135",
            "size": 19642
        },
        "icons/icon_32x32.png": {
            "hash": "af96f55a90eaf11b327f1b5f8834a051027dc506",
            "size": 2063
        },
        ...
    }
}
```
将URL按照```https://ymclapi.imucraft.org/assets/hash前两位/hash全部```构造并发送GET请求，获取对应的文件。如:
``` GET
https://ymclapi.imucraft.org/assets/b6/b62ca8ec10d07e6bf5ac8dae0c8c1d2e6a1e3356
```
即可获取对应的文件。