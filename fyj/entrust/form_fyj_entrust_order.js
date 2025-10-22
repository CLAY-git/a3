Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};
	
	var Dataaudit = Jxstar.findComboData('audit');
	var Datafyj_pur_state = Jxstar.findComboData('fyj_pur_state');
	var items = [{
		border:false,
		layout:'form',
		autoHeight:true,
		cls:'x-form-main',
		items:[{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'combo', fieldLabel:'状态', name:'fyj_entrust_order__fyj_auditing',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Dataaudit
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Dataaudit[0][0]},
					{xtype:'trigger', fieldLabel:'供应商名称', name:'fyj_entrust_order__fyj_supplier_name',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:50, allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_supplier", "layoutPage":"", "sourceField":"fyj_base_supplier.fyj_supplier_id;fyj_supplier_code;fyj_supplier_name;", "targetField":"fyj_entrust_order.fyj_supplier_id;fyj_supplier_code;fyj_supplier_name;", "whereSql":"fyj_base_supplier.fyj_auditing in ('1','3')", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_entrust_order.fyj_supplier_name"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_entrust_order_form');
						}},
					{xtype:'datefield', fieldLabel:'预计交货日期', name:'fyj_entrust_order__fyj_delivery_date', format:'Y-m-d', anchor:'100%'},
					{xtype:'combo', fieldLabel:'委外状态', name:'fyj_entrust_order__fyj_entrust_state', defaultval:'1',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_pur_state
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_pur_state[0][0]},
					{xtype:'datefield', fieldLabel:'提交时间', name:'fyj_entrust_order__fyj_before_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'主键', name:'fyj_entrust_order__fyj_order_id', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'生效时间', name:'fyj_entrust_order__fyj_audit_date', format:'Y-m-d H:i:s', anchor:'100%', readOnly:true},
					{xtype:'hidden', fieldLabel:'经手人id', name:'fyj_entrust_order__fyj_sales_userid', defaultval:'fun_getEmployeeId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑人id', name:'fyj_entrust_order__fyj_edit_userid', defaultval:'fun_getUserId()', anchor:'100%'},
					{xtype:'hidden', fieldLabel:'编辑部门id', name:'fyj_entrust_order__fyj_edit_deptid', defaultval:'fun_getDeptId()', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'委外单号', name:'fyj_entrust_order__fyj_order_code', anchor:'100%', maxLength:50},
					{xtype:'trigger', fieldLabel:'经手人', name:'fyj_entrust_order__fyj_sales_user', defaultval:'fun_getEmployeeName()',
						anchor:'100%', triggerClass:'x-form-search-trigger',
						maxLength:70, editable:false,
						onTriggerClick: function() {
							var selcfg = {"pageType":"combogrid", "nodeId":"fyj_base_employee", "layoutPage":"/public/layout/layout_tree.js", "sourceField":"fyj_base_employee.fyj_employee_id;fyj_base_employee.fyj_employee_name", "targetField":"fyj_entrust_order.fyj_sales_userid;fyj_sales_user;", "whereSql":"fyj_base_employee.fyj_auditing in ('1','3') and fyj_base_employee.fyj_is_out = '1'", "whereValue":"", "whereType":"", "isSame":"0", "isShowData":"1", "isMoreSelect":"0","isReadonly":"1","queryField":"","likeType":"all","fieldName":"fyj_entrust_order.fyj_sales_user"};
							JxSelect.createSelectWin(selcfg, this, 'node_fyj_entrust_order_form');
						}},
					{xtype:'numberfield', fieldLabel:'总金额', name:'fyj_entrust_order__fyj_total_money', readOnly:true, anchor:'100%', maxLength:22},
					{xtype:'combo', fieldLabel:'物料出库状态', name:'fyj_entrust_order__fyj_out_state', defaultval:'1',
						anchor:'100%', readOnly:true, editable:false,
						store: new Ext.data.SimpleStore({
							fields:['value','text'],
							data: Datafyj_pur_state
						}),
						emptyText: jx.star.select,
						mode: 'local',
						triggerAction: 'all',
						valueField: 'value',
						displayField: 'text',
						value: Datafyj_pur_state[0][0]},
					{xtype:'numberfield', fieldLabel:'已核销金额', name:'fyj_entrust_order__fyj_yet_money', defaultval:'0', anchor:'100%', maxLength:22},
					{xtype:'numberfield', fieldLabel:'未核销金额', name:'fyj_entrust_order__fyj_not_money', defaultval:'0', anchor:'100%', maxLength:22},
					{xtype:'hidden', fieldLabel:'供应商编码', name:'fyj_entrust_order__fyj_supplier_code', anchor:'100%'}
				]
			},{
				border:false,
				columnWidth:0.33,
				layout:'form',
				items:[
					{xtype:'textfield', fieldLabel:'编辑人', name:'fyj_entrust_order__fyj_edit_user', defaultval:'fun_getUserName()', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'textfield', fieldLabel:'编辑部门', name:'fyj_entrust_order__fyj_edit_dept', defaultval:'fun_getDeptName()', readOnly:true, anchor:'100%', maxLength:50},
					{xtype:'datefield', fieldLabel:'编辑日期', name:'fyj_entrust_order__fyj_edit_date', defaultval:'fun_getToday()', format:'Y-m-d', allowBlank:false, labelStyle:'color:#0077FF;', labelSeparator:'*', anchor:'100%'},
					{xtype:'datefield', fieldLabel:'修改日期', name:'fyj_entrust_order__fyj_modify_date', format:'Y-m-d', anchor:'100%', readOnly:true},
					{xtype:'textfield', fieldLabel:'修改人', name:'fyj_entrust_order__fyj_modify_user', readOnly:true, anchor:'100%', maxLength:70},
					{xtype:'hidden', fieldLabel:'供应商id', name:'fyj_entrust_order__fyj_supplier_id', anchor:'100%'}
				]
			}
			]
		},{
			anchor:'100%',
			border:false,
			layout:'column',
			autoHeight:true,
			items:[{
				border:false,
				columnWidth:0.99,
				layout:'form',
				items:[
					{xtype:'textarea', fieldLabel:'备注', name:'fyj_entrust_order__fyj_memo', anchor:'100%', height:60, maxLength:200}
				]
			}
			]
		}]
	}];
	
	config.param = {
		items: items,
		funid: 'fyj_entrust_order'
	};

	config.param.formWidth = '100%';
	JxFormSub.formAddTab(config);

	config.initpage = function(formNode){
	
	var myForm = formNode.page.getForm();
	var event = formNode.event;
  	
    event.on('aftercreate', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
	    self.refreshForm();
        var grid = myform.myGrid;
 		grid.getStore().reload();
    });
    
    event.on('aftersave', function(formNode) {
        var myform = event.form;
		var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
	    self.refreshForm();
        var grid = myform.myGrid;
 		grid.getStore().reload();
    });
    
    event.on('afteraudit', function (formNode) {
        var myform = event.form;
        var self = this;
        //refreshForm()是定义在Formevent.js中的一个自定义通用方法，通过事件aftersave驱动对该方法的调用，完成表单刷新
        var grid = myform.myGrid;
        grid.getStore().reload();
        self.refreshForm();
    });
};

config.eventcfg = {
	createEntrustIn:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_entrust_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_entrust_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_entrust_order__fyj_entrust_state');
		if (state == '2') {
			JxHint.alert(jx.project.tip135); //已完成的不允许生成委外入库单
			return false;
		}
		if (state == '3') {
			JxHint.alert(jx.project.tip136); //已取消的不允许生成委外入库单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_in';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_entrust_order&eventcode=createEntrustIn&keyid='+keyid;
		Request.postRequest(params, endcall);
	},
	createEntrustBack:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_entrust_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_entrust_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_entrust_order__fyj_entrust_state');
		if (state == '3') {
			JxHint.alert(jx.project.tip137); //已取消的不允许生成委外退货单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_back';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_entrust_order&eventcode=createEntrustBack&keyid='+keyid;
		Request.postRequest(params, endcall);
	},
    createEtMatOut:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_entrust_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_entrust_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_entrust_order__fyj_out_state');
		if (state == '2') {
			JxHint.alert(jx.project.tip138); //已完成的不允许生成委外物料出库单
			return false;
		}
		if (state == '3') {
			JxHint.alert(jx.project.tip139); //已取消的不允许生成委外物料出库单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_mat_out';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_entrust_order&eventcode=createEtMatOut&keyid='+keyid;
		Request.postRequest(params, endcall);
	},
	createEtMatBack:function(data){
        var self = this;
		var form = this.form
		var keyid = form.get('fyj_entrust_order__fyj_order_id');
        var record = form.myRecord;
        var auditing = form.get('fyj_entrust_order__fyj_auditing');
        if(auditing!='1' && auditing!='3'){
			JxHint.alert(jx.project.tip111);//单据未提交或未审核，不能执行
			return ;
		}
		var state = form.get('fyj_entrust_order__fyj_out_state');
		if (state == '3') {
			JxHint.alert(jx.project.tip140); //已取消的不允许生成委外物料退货单
			return false;
		}
		var endcall = function(data) {
			self.form.loadRecord(record);
			self.initForm();
			
            var in_where_sql = data.in_where_sql;
            //有生成入库单,打开入库单页面
            if (in_where_sql && in_where_sql != '') {
                var nodeId = 'fyj_entrust_mat_back';
                var pageParam = {
                    whereSql: in_where_sql,
                    whereValue: '',
                    whereType: ''
                };
                Jxstar.createNode(nodeId, pageParam);
            }
		};
		//发送请求
		var params = 'funid=fyj_entrust_order&eventcode=createEtMatBack&keyid='+keyid;
		Request.postRequest(params, endcall);
	}
}
	
	return new Jxstar.FormNode(config);
}