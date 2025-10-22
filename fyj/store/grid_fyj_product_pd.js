Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pd_state = Jxstar.findComboData('fyj_pd_state');

	var cols = [
	{col:{header:'状态', width:100, sortable:true, defaultval:'0', align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Dataaudit
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Dataaudit[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Dataaudit.length; i++) {
				if (Dataaudit[i][0] == value)
					return Dataaudit[i][1];
			}
		}}, field:{name:'fyj_product_pd__fyj_auditing',type:'string'}},
	{col:{header:'盘点状态', width:100, sortable:true, defaultval:'1', align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pd_state
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pd_state[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pd_state.length; i++) {
				if (Datafyj_pd_state[i][0] == value)
					return Datafyj_pd_state[i][1];
			}
		}}, field:{name:'fyj_product_pd__fyj_pd_state',type:'string'}},
	{col:{header:'*盘点人', width:134, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:70,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"sys_user", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"sys_user.user_id;user_name;", "targetField":"fyj_product_pd.fyj_sales_userid;fyj_sales_user;", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_pd.fyj_sales_user"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_pd_editgrid');
			}
		})}, field:{name:'fyj_product_pd__fyj_sales_user',type:'string'}},
	{col:{header:'*盘点仓库', width:195, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false, allowBlank:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_house", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_house.fyj_house_name;fyj_house_id;", "targetField":"fyj_product_pd.fyj_house_name;fyj_house_id;", "whereSql":"fyj_base_house.fyj_house_type in ('0')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_pd.fyj_house_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_pd_editgrid');
			}
		})}, field:{name:'fyj_product_pd__fyj_house_name',type:'string'}},
	{col:{header:'盘点日期', width:147, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d H:i:s',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d H:i:s');
		}}, field:{name:'fyj_product_pd__fyj_pd_date',type:'date'}},
	{col:{header:'盘点单号', width:185, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_product_pd__fyj_pd_code',type:'string'}},
	{col:{header:'编辑人', width:100, sortable:true, defaultval:'fun_getUserName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:70
		})}, field:{name:'fyj_product_pd__fyj_edit_user',type:'string'}},
	{col:{header:'*编辑日期', width:100, sortable:true, defaultval:'fun_getToday()', align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d', allowBlank:false,
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pd__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:100, sortable:true, defaultval:'fun_getDeptName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_product_pd__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:329, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_product_pd__fyj_memo',type:'string'}},
	{col:{header:'是否盘盈', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd__fyj_is_profit',type:'string'}},
	{col:{header:'是否盘亏', width:100, sortable:true, hidden:true}, field:{name:'fyj_product_pd__fyj_is_loss',type:'string'}},
	{col:{header:'提交日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pd__fyj_audit_date',type:'date'}},
	{col:{header:'盘点仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd__fyj_house_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getDeptId()'}, field:{name:'fyj_product_pd__fyj_edit_deptid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getUserId()'}, field:{name:'fyj_product_pd__fyj_edit_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd__fyj_pd_id',type:'string'}},
	{col:{header:'盘点人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd__fyj_sales_userid',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true}, field:{name:'fyj_product_pd__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pd__fyj_modify_date',type:'date'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_pd'
	};
	
	
	config.initpage = function(gridNode){
    Request.loadJS('/public/data/RuleData.js');
		var grid = gridNode.page;
		var event = gridNode.event;
    
    	grid.on('beforeedit', function(e) {
            var fyj_pd_state = e.record.get('fyj_product_pd__fyj_pd_state');
            if (e.field == 'fyj_product_pd__fyj_sales_user') {
                if (fyj_pd_state == '2'){
                    return false;
                }
            }
            
            if (e.field == 'fyj_product_pd__fyj_house_name') {
                if (fyj_pd_state == '2'){
                    return false;
                }
            }
            
            if (e.field == 'fyj_product_pd__fyj_memo') {
                if (fyj_pd_state == '2'){
                    return false;
                }
            }
            
            if (e.field == 'fyj_product_pd__fyj_pd_date') {
                if (fyj_pd_state == '2'){
                    return false;
                }
            }
        });
};
config.eventcfg = {
    createDet: function(){
        var self = this
        var records = self.grid.getSelectionModel().getSelections();
        if (!JxUtil.selected(records)) return; 
        //设置请求的参数
        var params = 'funid=fyj_product_pd&eventcode=createDet';
        for (var i = 0; i < records.length; i++) {
            var pd_code = records[i].get('fyj_product_pd__fyj_pd_code');
            var state = records[i].get('fyj_product_pd__fyj_pd_state');
            if (state == '3') {
                JxHint.alert('['+pd_code+']'+jx.project.tip94);//该盘点单已盘点完成！
                return;
            }
            params += '&keyids='+records[i].get('fyj_product_pd__fyj_pd_id'); 
        }
        var endcall = function() {
            self.grid.getStore().reload();
        }
        //发送请求
        Request.postRequest(params, endcall);
    },
    scanStart: function(){
        var self = this;
        var records = self.grid.getSelectionModel().getSelections();
        if (!JxUtil.selected(records)) return; 
        //设置请求的参数
        var params = 'funid=fyj_product_pd&eventcode=scanStart';
        for (var i = 0; i < records.length; i++) { 
            var audit = records[0].get('fyj_product_pd__fyj_auditing');
            if (audit == '1') {
                JxHint.alert(jx.project.tip95);//该盘点记录已经提交！
                return;
            }
            var state = records[0].get('fyj_product_pd__fyj_pd_state');
            if (state == '3') {
                JxHint.alert(jx.project.tip96);//该盘点单已完成！
                return;
            }
            var keyid = records[0].get(self.define.pkcol);
            params += '&keyid=' + keyid ;
        }
        Request.postRequest(params, function(){
            //重新加载数据
            self.grid.getStore().reload();
        });
	}
}
		
	return new Jxstar.GridNode(config);
}