#!/bin/bash
sleep 30
/opt/mssql-tools18/bin/sqlcmd -C -S localhost -U sa -P YourStrong\!Passw0rd -i /init.sql
