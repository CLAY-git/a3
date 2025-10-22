Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_version_type = Jxstar.findComboData('fyj_version_type');
	var Datayesno = Jxstar.findComboData('yesno');
	var Datafyj_pick_model = Jxstar.findComboData('fyj_pick_model');
	var Datamodel_show1 = Jxstar.findComboData('model_show1');
	var Datamodel_show = Jxstar.findComboData('model_show');
	var Datafyj_scan_type = Jxstar.findComboData('fyj_scan_type');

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
		}}, field:{name:'fyj_system_set__fyj_auditing',type:'string'}},
	{col:{header:'*版本类型', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_version_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datafyj_version_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_version_type.length; i++) {
				if (Datafyj_version_type[i][0] == value)
					return Datafyj_version_type[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_version_type',type:'string'}},
	{col:{header:'*版本号', width:100, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_system_set__fyj_version_no',type:'string'}},
	{col:{header:'*License检验日期', width:158, sortable:true, hidden:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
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
			editable:false, allowBlank:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_check_date',type:'string'}},
	{col:{header:'*使用库位', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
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
			editable:false, allowBlank:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_use_location',type:'string'}},
	{col:{header:'*使用批号', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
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
			editable:false, allowBlank:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_use_batch',type:'string'}},
	{col:{header:'*使用序列号', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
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
			editable:false, allowBlank:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_use_sn',type:'string'}},
	{col:{header:'*启用多单位', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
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
			editable:false, allowBlank:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_use_multiunit',type:'int'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_system_set__fyj_set_id',type:'string'}},
	{col:{header:'*启用多库存出入口', width:129, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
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
			editable:false, allowBlank:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_use_multistore',type:'string'}},
	{col:{header:'*启用拣货', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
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
			editable:false, allowBlank:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_use_pick',type:'string'}},
	{col:{header:'启用拣货的功能', width:100, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TriggerField({
			maxLength:200,
			editable:false,
			triggerClass:'x-form-search-trigger', 
			onTriggerClick: function() {
				var selcfg = {"pageType":"combogrid", "nodeId":"sel_fun", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fun_base.fun_id", "targetField":"fyj_system_set.fyj_pick_fun", "whereSql":"reg_type = 'main' and fun_id in ('fyj_product_out','fyj_work_pick')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"1","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_system_set.fyj_pick_fun"};
				JxSelect.createSelectWin(selcfg, this, 'node_fyj_system_set_editgrid');
			}
		})}, field:{name:'fyj_system_set__fyj_pick_fun',type:'string'}},
	{col:{header:'拣货模式', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_pick_model
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false,
			value: Datafyj_pick_model[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_pick_model.length; i++) {
				if (Datafyj_pick_model[i][0] == value)
					return Datafyj_pick_model[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_pick_type',type:'string'}},
	{col:{header:'*销售模块显示', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datamodel_show1
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datamodel_show1[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datamodel_show1.length; i++) {
				if (Datamodel_show1[i][0] == value)
					return Datamodel_show1[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_sales_show',type:'string'}},
	{col:{header:'*采购模块显示', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datamodel_show1
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datamodel_show1[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datamodel_show1.length; i++) {
				if (Datamodel_show1[i][0] == value)
					return Datamodel_show1[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_pur_show',type:'string'}},
	{col:{header:'*资金模块显示', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datamodel_show
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datamodel_show[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datamodel_show.length; i++) {
				if (Datamodel_show[i][0] == value)
					return Datamodel_show[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_account_show',type:'string'}},
	{col:{header:'*委外模块显示', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datamodel_show1
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datamodel_show1[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datamodel_show1.length; i++) {
				if (Datamodel_show1[i][0] == value)
					return Datamodel_show1[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_entrust_show',type:'string'}},
	{col:{header:'*生产模块显示', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datamodel_show1
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datamodel_show1[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datamodel_show1.length; i++) {
				if (Datamodel_show1[i][0] == value)
					return Datamodel_show1[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_work_show',type:'string'}},
	{col:{header:'*使用质检', width:100, sortable:true, align:'center',
		editable:true, hcss:'color:#0077FF;',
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
			editable:false, allowBlank:false,
			value: Datayesno[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datayesno.length; i++) {
				if (Datayesno[i][0] == value)
					return Datayesno[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_use_quality',type:'string'}},
	{col:{header:'是否离线', width:100, sortable:true, defaultval:'1', align:'center',
		editable:true, hcss:'color:#2E6DA4;',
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
		}}, field:{name:'fyj_system_set__fyj_use_offline',type:'string'}},
	{col:{header:'*APP扫描模式', width:100, sortable:true, defaultval:'1', align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_scan_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datafyj_scan_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_scan_type.length; i++) {
				if (Datafyj_scan_type[i][0] == value)
					return Datafyj_scan_type[i][1];
			}
		}}, field:{name:'fyj_system_set__fyj_scan_type',type:'string'}},
	{col:{header:'是否使用声光标签', width:128, sortable:true, align:'center',
		editable:true, hcss:'color:#2E6DA4;',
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
		}}, field:{name:'fyj_system_set__fyj_use_sound',type:'string'}},
	{col:{header:'数据备份路径', width:186, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_system_set__fyj_data_backup_address',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '0',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_system_set'
	};
	
	
	config.initpage = function (gridNode) {
    var grid = gridNode.page;
    var event = gridNode.event;
    event.on('afteraudit', function (ge) {
        var params = 'funid=sys_fun_base&moduleid=&pagetype=grid&eventcode=createNode&projectpath=' + Jxstar.session['project_path'];

        //生成文件后自动加载该文件
        var hdcall = function () {
            var params2 = 'funid=sys_fun_base&pagetype=grid&eventcode=createRule&projectpath=' + Jxstar.session['project_path'];
            //生成文件后自动加载该文件
            var hdcall2 = function () {
                Request.loadJS('/public/data/RuleData.js');
                Request.loadJS('/public/data/NodeDefine.js');
            };
            Request.postRequest(params2, hdcall2);
        };
        //发送请求
        Request.postRequest(params, hdcall);

    });
    grid.on('afteredit', function (e) {
        if (e.field == 'fyj_system_set__fyj_version_type') {
            var fyj_version_type = e.record.get('fyj_system_set__fyj_version_type');
            if (fyj_version_type == 'A1') {
                var fyj_use_location = '1';
                var fyj_use_batch = '0';
                var fyj_use_sn = '0';
                var fyj_use_multiunit = '0';
                var fyj_sales_show = '1';
                var fyj_pur_show = '1';
                var fyj_account_show = '1';
                var fyj_entrust_show = '1';
                var fyj_work_show = '1';
                var fyj_use_quality = '0';
                var fyj_use_multistore = '0';
                var fyj_use_pick = '0';
                var fyj_pick_fun = '';
            } else if (fyj_version_type == 'A2') {
                var fyj_use_location = '1';
                var fyj_use_batch = '1';
                var fyj_use_sn = '1';
                var fyj_use_multiunit = '0';
                var fyj_sales_show = '1';
                var fyj_pur_show = '1';
                var fyj_account_show = '1';
				var fyj_entrust_show = '1';
                var fyj_work_show = '1';
                var fyj_use_quality = '0';
                var fyj_use_multistore = '1';
                var fyj_use_pick = '0';
                var fyj_pick_fun = '';
            } else if (fyj_version_type == 'A3') {
                var fyj_use_location = '1';
                var fyj_use_batch = '1';
                var fyj_use_sn = '1';
                var fyj_use_multiunit = '1';
                var fyj_sales_show = '3';
                var fyj_pur_show = '3';
                var fyj_account_show = '2';
				var fyj_entrust_show = '1';
                var fyj_work_show = '1';
                var fyj_use_quality = '0';
                var fyj_use_multistore = '1';
                var fyj_use_pick = '1';
                var fyj_pick_fun = '';
            }else if (fyj_version_type == 'B1') {
                var fyj_use_location = '1';
                var fyj_use_batch = '1';
                var fyj_use_sn = '1';
                var fyj_use_multiunit = '1';
                var fyj_sales_show = '3';
                var fyj_pur_show = '3';
                var fyj_account_show = '2';
				var fyj_entrust_show = '1';
                var fyj_work_show = '2';
                var fyj_use_quality = '0';
                var fyj_use_multistore = '1';
                var fyj_use_pick = '1';
                var fyj_pick_fun = '';
            }else if (fyj_version_type == 'B2') {
                var fyj_use_location = '1';
                var fyj_use_batch = '1';
                var fyj_use_sn = '1';
                var fyj_use_multiunit = '1';
                var fyj_sales_show = '3';
                var fyj_pur_show = '3';
                var fyj_account_show = '2';
				var fyj_entrust_show = '3';
                var fyj_work_show = '3';
                var fyj_use_quality = '1';
                var fyj_use_multistore = '1';
                var fyj_use_pick = '1';
                var fyj_pick_fun = '';
            }
            e.record.set('fyj_system_set__fyj_use_location', fyj_use_location);
            e.record.set('fyj_system_set__fyj_use_batch', fyj_use_batch);
            e.record.set('fyj_system_set__fyj_use_sn', fyj_use_sn);
            e.record.set('fyj_system_set__fyj_use_multiunit', fyj_use_multiunit);
            e.record.set('fyj_system_set__fyj_sales_show', fyj_sales_show);
            e.record.set('fyj_system_set__fyj_pur_show', fyj_pur_show);
            e.record.set('fyj_system_set__fyj_account_show', fyj_account_show);
            e.record.set('fyj_system_set__fyj_use_multistore', fyj_use_multistore);
            e.record.set('fyj_system_set__fyj_use_pick', fyj_use_pick);
            e.record.set('fyj_system_set__fyj_pick_fun', fyj_pick_fun);
            e.record.set('fyj_system_set__fyj_entrust_show', fyj_entrust_show);
            e.record.set('fyj_system_set__fyj_work_show', fyj_work_show);
            e.record.set('fyj_system_set__fyj_use_quality', fyj_use_quality);
        }
    });
};
		
	return new Jxstar.GridNode(config);
}