Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pd_state = Jxstar.findComboData('fyj_pd_state');
	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'状态', width:100, sortable:true, align:'center',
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
	{col:{header:'盘点状态', width:150, sortable:true, align:'center',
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
	{col:{header:'盘点单号', width:185, sortable:true}, field:{name:'fyj_product_pd__fyj_pd_code',type:'string'}},
	{col:{header:'盘点仓库', width:120, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:50,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_house", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_house.fyj_house_name;fyj_house_id;", "targetField":"fyj_product_pd.fyj_house_name;fyj_house_id;", "whereSql":"fyj_base_house.fyj_house_type in ('0')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_pd.fyj_house_name"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_pd_loss_editgrid');
			}
		})}, field:{name:'fyj_product_pd__fyj_house_name',type:'string'}},
	{col:{header:'盘点人', width:119, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:70,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"sys_user", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"sys_user.user_id;user_name;", "targetField":"fyj_product_pd.fyj_sales_userid;fyj_sales_user;", "whereSql":"", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_product_pd.fyj_sales_user"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_product_pd_loss_editgrid');
			}
		})}, field:{name:'fyj_product_pd__fyj_sales_user',type:'string'}},
	{col:{header:'盘点日期', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pd__fyj_pd_date',type:'date'}},
	{col:{header:'是否盘亏', width:100, sortable:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_product_pd__fyj_is_loss',type:'string'}},
	{col:{header:'编辑人', width:112, sortable:true}, field:{name:'fyj_product_pd__fyj_edit_user',type:'string'}},
	{col:{header:'编辑日期', width:131, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pd__fyj_edit_date',type:'date'}},
	{col:{header:'编辑部门', width:123, sortable:true}, field:{name:'fyj_product_pd__fyj_edit_dept',type:'string'}},
	{col:{header:'备注', width:312, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_product_pd__fyj_memo',type:'string'}},
	{col:{header:'是否盘盈', width:100, sortable:true, hidden:true, align:'center',
		editable:false,
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datayesno
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_product_pd__fyj_is_profit',type:'string'}},
	{col:{header:'提交日期', width:100, sortable:true, hidden:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_product_pd__fyj_audit_date',type:'date'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd__fyj_edit_deptid',type:'string'}},
	{col:{header:'盘点人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd__fyj_sales_userid',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd__fyj_edit_userid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd__fyj_pd_id',type:'string'}},
	{col:{header:'盘点仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_product_pd__fyj_house_id',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_product_pd_loss'
	};
	
	
	
		
	return new Jxstar.GridNode(config);
}