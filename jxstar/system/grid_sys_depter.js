Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var cols = [
	{col:{header:'部门编码', width:100, sortable:true}, field:{name:'sys_dept__dept_code',type:'string'}},
	{col:{header:'部门名称', width:100, sortable:true}, field:{name:'sys_dept__dept_name',type:'string'}},
	{col:{header:'备注', width:100, sortable:true}, field:{name:'sys_dept__memo',type:'string'}},
	{col:{header:'是否注销', width:100, sortable:true, defaultval:'0', align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.Checkbox(),
		renderer:function(value) {
			return value=='1' ? jx.base.yes : jx.base.no;
		}}, field:{name:'sys_dept__is_novalid',type:'string'}},
	{col:{header:'部门级别', width:100, sortable:true, colindex:10000, align:'right',renderer:JxUtil.formatInt()}, field:{name:'sys_dept__dept_level',type:'int'}},
	{col:{header:'部门ID', width:100, sortable:true, colindex:10000}, field:{name:'sys_dept__dept_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '0',
		isshow: '1',
		funid: 'sys_depter'
	};
	
	
	//修改负责人
    JxUtil.showDeptUser = function(dataId){
        var define = Jxstar.findNode('sys_user');
        var hdcall = function(page) {
            var options = {
                where_sql: 'sys_user.is_novalid = ? and sys_user.dept_id like ? ',
                where_type: 'string;string',
                where_value: '0;'+dataId
            };
            Jxstar.loadData(page, options);
            
            
            page.on('destroy', function(){
            	var pgrid = JxUtil.headerGrid;
                if (pgrid) pgrid.getStore().reload();
            });
        };

        Jxstar.showData({
            filename: define.gridpage,
            pagetype: 'xeditgrid',
            title: define.nodetitle, 
            callback: hdcall
        });
    };

	cols[cols.length] = {col:
		{header:'部门负责人', width:180, align:'center',
			renderer: function(value, metaData, record) {
				return value||'';
			}
		}, field:{name:'sys_dept__dept_header',type:'string'}
	};
	cols[cols.length] = {col:
		{header:'操作', width:120, align:'center',
			renderer: function(value, metaData, record) {
                var dataId = record.get('sys_dept__dept_id');
                var html = '<button onclick=\'JxUtil.showDeptUser("'+ dataId +'")\'>修改负责人</button>'
                return html;
			}
		}
	};
	cols[cols.length] = {col:
		{header:'部门兼职领导', width:180, align:'center',
			renderer: function(value, metaData, record) {
				return value||'';
			}
		}, field:{name:'sys_dept__header_two',type:'string'}
	};

	config.initpage = function(gridNode){
		var grid = gridNode.page;
        JxUtil.headerGrid = grid;
        grid.on('beforedestroy', function(){
            JxUtil.headerGrid = null;
            delete JxUtil.headerGrid;
        });
        
        var getdept = function(data, deptid){
            if (!data) return '';
            var us = [];
            var users = data[deptid]; 
            if (users && users.length > 0) {
                users = users.substring(0, users.length-1);
                us = users.split('&');
            }

            var uls = '<ul style="width:160px;" >';
            for (var j = 0; j < us.length; j++) {
                var names = us[j].split(';');
                uls += '<li style="margin:0 5px 0 5px;float:left;" dataid="'+ names[0] +'"><a class="x-ashow">'+ names[1] +'</a></li>';
            }
            uls += '</ul>';
            return uls;
        };
        var showtmp = function(st){
            if (!grid.el) return;
            
            var cnt = st.getCount();
			var pks = '';
			for (var i = 0; i < cnt; i++) {
				var record = st.getAt(i);
				pks += record.get('sys_dept__dept_id') + ',';
			}
			pks = pks.substr(0, pks.length-1);
            
            //设置请求的参数
            var params = 'funid=sys_depter&eventcode=showtmp&keyids='+ pks;

            var endcall = function(data) {
				if (Ext.isEmpty(data)) return;
                
                for (var i = 0; i < st.getCount(); i++) {
                    var record = st.getAt(i);
                    var deptid = record.get('sys_dept__dept_id');
                    
                    var oneuls = getdept(data.one, deptid);
                    record.set('sys_dept__dept_header', oneuls);
                    var twouls = getdept(data.two, deptid);
                    record.set('sys_dept__header_two', twouls);
                    
                    record.commit();
                }
                
            };

            //发送请求
            Request.postRequest(params, endcall);
        };

		grid.getStore().on('load', showtmp);
	};
		
	return new Jxstar.GridNode(config);
}