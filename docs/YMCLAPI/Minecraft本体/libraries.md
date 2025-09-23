# Libraries获取

::: tip
在进行该步骤之前，请确保你已经获取到了对应版本信息。如果没有，请参见```Minecraft本体```下的```版本信息获取```。
:::
在获取对应版本信息后，找到```"libraries"```字段下的```"url"```字段，将其中的```libraries.minecraft.net```替换为```ymclapi.imucraft.org/libraries```发送GET请求，获得对应的文件，此处以```java-objc-bridge```为例。

``` GET
https://ymclapi.imucraft.org/libraries/ca/weblite/java-objc-bridge/1.1/java-objc-bridge-1.1.jar
```
即可获取对应的文件。