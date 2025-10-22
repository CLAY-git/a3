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