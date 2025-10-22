Jxstar.currentPage = function() {
	var config = {param:{},initpage:function(page, define){},eventcfg:{}};

	var Datafyj_house_type = Jxstar.findComboData('fyj_house_type');
	var Datayesno = Jxstar.findComboData('yesno');

	var cols = [
	{col:{header:'*仓库编号', width:182, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_base_house__fyj_house_code',type:'string'}},
	{col:{header:'*仓库名称', width:176, sortable:true, editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.TextField({
			maxLength:50, allowBlank:false
		})}, field:{name:'fyj_base_house__fyj_house_name',type:'string'}},
	{col:{header:'级别', width:100, sortable:true, hidden:true, defaultval:'1', align:'right',renderer:JxUtil.formatInt()}, field:{name:'fyj_base_house__fyj_house_level',type:'int'}},
	{col:{header:'*类型', width:121, sortable:true, defaultval:'0', align:'center',
		editable:true, hcss:'color:#0077FF;',
		editor:new Ext.form.ComboBox({
			store: new Ext.data.SimpleStore({
				fields:['value','text'],
				data: Datafyj_house_type
			}),
			emptyText: jx.star.select,
			mode: 'local',
			triggerAction: 'all',
			valueField: 'value',
			displayField: 'text',
			editable:false, allowBlank:false,
			value: Datafyj_house_type[0][0]
		}),
		renderer:function(value){
			for (var i = 0; i < Datafyj_house_type.length; i++) {
				if (Datafyj_house_type[i][0] == value)
					return Datafyj_house_type[i][1];
			}
		}}, field:{name:'fyj_base_house__fyj_house_type',type:'string'}},
	{col:{header:'是否计算需求', width:100, sortable:true, hidden:true, defaultval:'1', align:'center',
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
		}}, field:{name:'fyj_base_house__fyj_cal_need',type:'string'}},
	{col:{header:'所属仓库', width:199, sortable:true, hidden:true}, field:{name:'fyj_base_house__fyj_belong_house',type:'string'}},
	{col:{header:'所属仓库编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_house__fyj_belong_housecode',type:'string'}},
	{col:{header:'编辑人', width:146, sortable:true, defaultval:'fun_getUserName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:70
		})}, field:{name:'fyj_base_house__fyj_edit_user',type:'string'}},
	{col:{header:'编辑部门', width:136, sortable:true, defaultval:'fun_getDeptName()', editable:false,
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_base_house__fyj_edit_dept',type:'string'}},
	{col:{header:'编辑日期', width:100, sortable:true, defaultval:'fun_getToday()', align:'center',
		editable:false,
		editor:new Ext.form.DateField({
			format: 'Y-m-d',
			minValue: '1900-01-01'
		}),
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_house__fyj_edit_date',type:'date'}},
	{col:{header:'卡号', width:100, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:50
		})}, field:{name:'fyj_base_house__fyj_card_no',type:'string'}},
	{col:{header:'说明', width:293, sortable:true, editable:true, hcss:'color:#2E6DA4;',
		editor:new Ext.form.TextField({
			maxLength:200
		})}, field:{name:'fyj_base_house__fyj_memo',type:'string'}},
	{col:{header:'是否快速生成', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_house__fyj_is_fast',type:'string'}},
	{col:{header:'编辑人id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getUserId()'}, field:{name:'fyj_base_house__fyj_edit_userid',type:'string'}},
	{col:{header:'所属仓库id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_house__fyj_belong_houseid',type:'string'}},
	{col:{header:'主键', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_house__fyj_house_id',type:'string'}},
	{col:{header:'编辑部门id', width:100, sortable:true, colindex:10000, hidden:true, defaultval:'fun_getDeptId()'}, field:{name:'fyj_base_house__fyj_edit_deptid',type:'string'}},
	{col:{header:'父级编码', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_house__fyj_father_code',type:'string'}},
	{col:{header:'是否处理导入', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_house__fyj_imp_state',type:'string'}},
	{col:{header:'处理导入前id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_house__fyj_old_typeid',type:'string'}},
	{col:{header:'类型名称', width:100, sortable:true, hidden:true}, field:{name:'fyj_base_house__fyj_type_name',type:'string'}},
	{col:{header:'修改人', width:100, sortable:true}, field:{name:'fyj_base_house__fyj_modify_user',type:'string'}},
	{col:{header:'修改时间', width:100, sortable:true, align:'center',
		renderer:function(value) {
			return JxUtil.renderDate(value, 'Y-m-d');
		}}, field:{name:'fyj_base_house__fyj_modify_date',type:'date'}},
	{col:{header:'修改人id', width:100, sortable:true, colindex:10000, hidden:true}, field:{name:'fyj_base_house__fyj_modify_userid',type:'string'}}
	];
	
	config.param = {
		cols: cols,
		sorts: null,
		hasQuery: '1',
		isedit: '1',
		isshow: '1',
		funid: 'fyj_base_house'
	};
	
	
	config.initpage = function(gridNode){
    var grid = gridNode.page;
    //表格编辑前事件，删除状态的记录不能修改
    grid.on('beforeedit', function(event) {
        var r = event.record;
        var is_fast = r.get('fyj_base_house__fyj_is_fast');
        if(is_fast == '1'){
            if(event.field!='fyj_base_house__fyj_card_no'&&event.field!='fyj_base_house__fyj_memo'){
                return false;
            }
        }
        if(event.field=='fyj_base_house__fyj_card_no'){
            var fyj_house_type = r.get('fyj_base_house__fyj_house_type');
            if(fyj_house_type == '0'){
                return false;
            }
            
        }
    });
};

config.eventcfg = {
    //创建库位
	create_locat: function(){	
		var self = this;
		var records = self.grid.getSelectionModel().getSelections(); 
		if (!JxUtil.selectone(records)) return; // 单选
        var fyj_house_id = records[0].get(self.define.pkcol);
		var fyj_house_type = records[0].get("fyj_base_house__fyj_house_type");
		this.create_Window(fyj_house_id);			
	},
    create_Window: function(fyj_house_id) {
		var Form = new Ext.form.FormPanel({
			id: 'node_mat_form',
			style: 'padding:15px;',
			border: false,
			frame: false,
			layout:'form',
			baseCls: 'x-plain',
			items: [
				{xtype:'numberfield', fieldLabel:jx.project.tip5,labelStyle:'color:#0000FF;',labelSeparator:'*', name:'hw_num', allowDecimals:false, nanText:jx.project.tip6},
                {xtype:'numberfield', fieldLabel:jx.project.tip7,labelStyle:'color:#0000FF;',labelSeparator:'*', name:'hjcs', allowDecimals:false, nanText:jx.project.tip6},
                {xtype:'numberfield', fieldLabel:jx.project.tip8,labelStyle:'color:#0000FF;',labelSeparator:'*', name:'mchws', allowDecimals:false, nanText:jx.project.tip6},
    		]
		});

		//添加缺省值
		var form = Form.getForm();
			
		var self = this;
		//创建对话框
		var win = new Ext.Window({
			title:	jx.project.tip9,
			layout:'fit',
			width:360,
			height:265,
			resizable: false,
			modal: true,
			closeAction:'close',
			items:[Form],

			buttons: [{
				text:jx.base.ok,		//'确定'
				handler:function(){
					//数据校验
					if (!form.isValid()) {
						JxHint.alert(jx.event.datavalid);	//'请确保输入的数据正确完整！'
						return;
					}
					self.exe_Check(fyj_house_id,form);
					win.close();
				}
			},{
				text:jx.base.cancel,	//'取消'
				handler:function(){win.close();}
			}]
		});
		win.show();
	},
    exe_Check: function(fyj_house_id,form) {	
	    var self = this;
        var hw_num = form.findField('hw_num').getValue();
        var hjcs = form.findField('hjcs').getValue();
        var mchws = form.findField('mchws').getValue();
		var params = 'funid=fyj_base_house&fyj_house_id=' + fyj_house_id+"&hw_num="+hw_num+'&hjcs='+hjcs+"&mchws="+mchws ;
		params += '&pagetype=grid&eventcode=create_locat';
		//alert(params);
		var endcall = function(data) {
			//重新加载数据
			self.grid.getStore().reload();
		};
		//发送请求
		Request.postRequest(params, endcall);
	},
    startSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_base_house&key_name=fyj_house_id&location_name=fyj_house_id&control_type=1';
		for (var i = 0; i < records.length; i++) {
			params += '&keyIds=' + records[i].get('fyj_base_house__fyj_house_id');
		}
        Request.postRequest(params, null);
    },
    stopSound: function (data) {
        var self = this;
        var records = JxUtil.getSelectRows(this.grid);
		if (!JxUtil.selected(records))
            return;
        var params = 'funid=app_ws&eventcode=pcSoundControl&table_name=fyj_base_house&key_name=fyj_house_id&location_name=fyj_house_id&control_type=2';
		for (var i = 0; i < records.length; i++) {
			params += '&keyIds=' + records[i].get('fyj_base_house__fyj_house_id');
		}
        Request.postRequest(params, null);
    }
}
		
	return new Jxstar.GridNode(config);
}