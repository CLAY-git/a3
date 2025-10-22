	
	config.eventcfg = {		
		dataImportParam: function() {
			var roleId = this.grid.fkValue;

			var options = {
				whereSql: 'fun_id not in (select fun_id from sys_role_fun where role_id = ?)',
				whereValue: roleId,
				whereType: 'string'
			};
			return options;
		},
        
        setSQL: function(){
			var records = this.grid.getSelectionModel().getSelections();
			if (!JxUtil.selectone(records)) return;
			var selfunid = records[0].get('sys_role_fun__role_fun_id');
			
			//加载Form数据
			var hdcall = function(page) {
				//设置外键键
				page.getForm().fkName = 'sys_user_funx__role_fun_id';
				page.getForm().fkValue = selfunid;
				
				//加载显示数据
				var options = {
					where_sql: 'sys_user_funx.role_fun_id = ?',
					where_type: 'string',
					where_value: selfunid,
					callback: function(data) {
						//如果没有数据则执行新增
						if (data.length == 0) {
							page.formNode.event.create();
						} else {
							var r = page.formNode.event.newRecord(data[0]);
							
							page.getForm().myRecord = r;
							page.getForm().loadRecord(r);
						}
					}
				};
				Jxstar.queryData('sys_role_funx', options);
			};
			
			//显示数据
			var define = Jxstar.findNode('sys_role_funx');
			Jxstar.showData({
				filename: define.formpage,
				title: define.nodetitle,
				width: 750,
				height: 470,
				callback: hdcall
			});
		},
		
		clearSql: function(selfunid) {
			var params = 'selfunid=' + selfunid + '&funid=sys_role_fun';
			params += '&pagetype=grid&eventcode=clearsql';

			//发送请求，清除数据权限SQL缓存
			Request.postRequest(params, null);
		},

		setData: function(){
			var records = this.grid.getSelectionModel().getSelections();
			if (!JxUtil.selectone(records)) return;

			var pkcol = this.define.pkcol;
			var selfunid = records[0].get(pkcol);
			
			//过滤条件
			var where_sql = 'sys_role_data.role_fun_id = ?';
			var where_type = 'string';
			var where_value = selfunid;
			
			//加载数据
			var hdcall = function(grid) {
				//显示数据
				JxUtil.delay(500, function(){
					//设置外键值
					grid.fkValue = where_value;
					Jxstar.loadData(grid, {where_sql:where_sql, where_value:where_value, where_type:where_type});
				});
			};

			var srcDefine = Jxstar.findNode('sys_role_data');
			//显示数据
			Jxstar.showData({
				filename: srcDefine.gridpage,
				title: srcDefine.nodetitle, 
				pagetype: 'subgrid',
				nodedefine: srcDefine,
				callback: hdcall
			});
			
			//清除数据权限SQL缓存
			this.clearSql(selfunid);
		},
		
		hideCol: function(){
			var records = this.grid.getSelectionModel().getSelections();
			if (!JxUtil.selectone(records)) return;

			var pkcol = this.define.pkcol;
			var roleFunId = records[0].get(pkcol);
			var funId = records[0].get('sys_role_fun__fun_id');
			
			//过滤条件
			var where_sql = 'sys_role_field.role_fun_id = ?';
			var where_type = 'string';
			var where_value = roleFunId;
			
			//加载数据
			var hdcall = function(grid) {
				//显示数据
				JxUtil.delay(500, function(){
					//设置外键值
					grid.fkValue = roleFunId;
					grid.selFunId = funId;
					Jxstar.loadData(grid, {where_sql:where_sql, where_value:where_value, where_type:where_type});
				});
			};

			var srcDefine = Jxstar.findNode('sys_role_field');
			//显示数据
			Jxstar.showData({
				filename: srcDefine.gridpage,
				title: srcDefine.nodetitle, 
				pagetype: 'subgrid',
				nodedefine: srcDefine,
				callback: hdcall
			});
		},
		
		setOtherEvent: function(){
			var records = this.grid.getSelectionModel().getSelections();
			if (!JxUtil.selectone(records)) return;

			var pkcol = this.define.pkcol;
			var selfunid = records[0].get(pkcol);
			
			//过滤条件
			var where_sql = 'sys_role_event.role_fun_id = ?';
			var where_type = 'string';
			var where_value = selfunid;
			
			//加载数据
			var hdcall = function(grid) {
				//显示数据
				JxUtil.delay(500, function(){
					//设置外键值
					grid.fkValue = where_value;
					Jxstar.loadData(grid, {where_sql:where_sql, where_value:where_value, where_type:where_type});
				});
			};

			var srcDefine = Jxstar.findNode('sys_role_event');
			//显示数据
			Jxstar.showData({
				filename: srcDefine.gridpage,
				title: srcDefine.nodetitle, 
				pagetype: 'subgrid',
				nodedefine: srcDefine,
				callback: hdcall
			});
		},
		
		addDataType: function(pageType){
			var title = jx.sys.moreadd;	//'批量添加'
			if (pageType == 'deltype') title = jx.sys.moredel;	//'批量删除'
			
			var records = this.grid.getSelectionModel().getSelections();
			if (!JxUtil.selected(records)) return;

			var selfunid = '';
			var pkcol = this.define.pkcol;
			if (records.length > 0) {
				for (var i = 0, n = records.length; i < n; i++) {
					selfunid += records[i].get(pkcol) + ',';
				}
				selfunid =selfunid.substring(0, selfunid.length - 1);
			}
			
			//加载数据
			var hdcall = function(grid) {
				//显示数据
				JxUtil.delay(500, function(){
					//设置外键值
					grid.fkValue = selfunid;
					Jxstar.loadData(grid, {where_sql:'', where_value:'', where_type:''});
				});
			};

			//显示数据
			Jxstar.showData({
				filename: '/jxstar/system/grid_sys_datatype.js',
				title: title+jx.sys.dataright,	//'数据权限'
				pagetype: pageType,
				nodedefine: Jxstar.findNode('sys_datatype'),
				callback: hdcall
			});
			
			//清除数据权限SQL缓存
			this.clearSql(selfunid);
		},
		
		/**
		* 设置指定列所有记录的值
		* type -- 列名
		* value -- 列的值
		**/
		setColValue: function(type, value) {
			var fieldName = 'sys_role_fun__is_'+type;
			
			var store = this.grid.getStore();
			for (var i = 0, n = store.getCount(); i < n; i++) {
				var record = store.getAt(i);
				
				record.set(fieldName, value);
			}
		}
		
	};



